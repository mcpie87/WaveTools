require 'json'
require 'csv'
require 'awesome_print'
require 'byebug'
require 'fileutils'

DATAMINE_PATH = ENV.fetch("DATAMINE_PATH", File.expand_path("~/projects/wuwa/WutheringWaves_Data"))
BINDATA = "BinData"
TEXTMAPS = "Textmaps"

# textmaps_en = "#{DATAMINE_PATH}/#{TEXTMAPS}/en/multi_text/MultiText.json"
# textmaps_file = File.open(textmaps_en)

WEAPON_TYPE = {
    1 => "Broadblade",
    2 => "Sword",
    3 => "Pistols",
    4 => "Gauntlets",
    5 => "Rectifier",
}

def convert_to_png(path)
  directory = File.dirname(path)
  filename  = File.basename(path)
  filename = filename.sub(/\A(.+)\.\1\z/, '\1')

  "#{directory}/#{filename}.png"
end

def convert_to_webp(path)
  directory = File.dirname(path)
  filename  = File.basename(path)
  filename = filename.sub(/\A(.+)\.\1\z/, '\1')

  "#{directory}/#{filename}.webp"
end

def parse_iteminfo(item)
    {
        id: item["Id"],
        name: get_textmap_name(item["Name"]),
        attributes_description: get_textmap_name(item["AttributesDescription"]),
        bg_description: get_textmap_name(item["BgDescription"]),
        icon: convert_to_png(item["Icon"]),
        icon_middle: convert_to_png(item["IconMiddle"]),
        icon_small: convert_to_png(item["IconSmall"]),
        rarity: item["QualityId"],
    }
end

# convert Consume: [{Key, Value}]
# into something more appealing to the eye
# above describes a single material in a level, for example key=2, value=1000
# means shell credit cost of 1000
def convert_ascension_cost(item_database, entry)
    entry.map do |e|
        item = item_database[e["Key"]]
        {
            id: item["Id"],
            name: get_textmap_name(item["Name"]),
            value: e["Value"],
        }
    end
end

def get_textmap_name(id)
    TEXTMAP_JSON[id]&.[]("Content") || "NO CONTENT"
    # TEXTMAP_JSON.each do |textmap|
    #     if textmap["Id"] == id
    #         return textmap["Content"]
    #     end
    # end
    # return nil
end

def load_file(path, keepArray = false, key = "Id")
    if File.exist?(path)
        json = JSON.load(File.open(path))
    else
        stem = File.basename(path, ".json")
        parts = Dir.glob("#{File.dirname(path)}/#{stem}_*.json")
            .select { |p| p.match?(/_(\d+)\.json\z/) }
            .sort_by { |p| p[/_(\d+)\.json\z/, 1].to_i }
        json = if parts.empty?
            JSON.load(File.open(path))
        else
            parts.flat_map { |p| JSON.load(File.open(p)) }
        end
    end
    # byebug
    return json if keepArray
    # byebug
    json = json.each_with_object({}) do |element, acc|
        acc[element[key]] = element
    end
end
TEXTMAP_JSON = load_file("#{DATAMINE_PATH}/#{TEXTMAPS}/en/multi_text/MultiText.json")

def save_json(data, path)
    FileUtils.mkdir_p("out") unless Dir.exist?("out")
    out_path = "out/#{path}"
    File.open(out_path, "w") do |f|
        f.write(JSON.pretty_generate(data))
        # f.write(data.to_json)
    end
    puts "Generated #{out_path}."
end

def save_csv(data, path)
    out_path = "out/#{path}"
    CSV.open(out_path, "w") do |csv|
        data.each do |v|
            csv << v
        end
    end
    puts "Generated #{out_path}."
end

def get_item_info(item_id, keys = nil)
  @iteminfo_config ||= load_file("#{DATAMINE_PATH}/#{BINDATA}/item/iteminfo.json")
  @phantomiteminfo_config ||= load_file("#{DATAMINE_PATH}/#{BINDATA}/phantom/phantomitem.json", false, "ItemId")

  @roguecurrency_config ||= load_file("#{DATAMINE_PATH}/#{BINDATA}/Rogue/roguecurrency.json")

  row = @iteminfo_config[item_id] || @phantomiteminfo_config[item_id] || @roguecurrency_config[item_id]

  fields = {}

  # default-safe fields (only if row exists)
  if row
    fields[:icon] = -> { convert_to_png(row["Icon"]) }
    fields[:icon_middle] = -> { convert_to_png(row["IconMiddle"]) }
    fields[:icon_small] = -> { convert_to_png(row["IconSmall"]) }
    fields[:rarity] = -> { row["QualityId"] }
  end

  if row && row["MonsterId"]
    fields[:id] = -> { row["ItemId"] }
    fields[:name] = -> { get_textmap_name(row["MonsterName"]) }

  elsif item_id == 80100004
    fields[:id] = -> { item_id }
    fields[:name] = -> { get_textmap_name("ItemInfo_80100004_Name") }
    fields[:rarity] ||= -> { nil }

  elsif row
    fields[:id] = -> { row["Id"] }
    fields[:name] = -> { get_textmap_name(row["Name"]) }
    fields[:attributes_description] = -> { get_textmap_name(row["AttributesDescription"]) }
    fields[:bg_description] = -> { get_textmap_name(row["BgDescription"]) }
  end

  selected = (keys || fields.keys).map(&:to_sym)

  selected.map do |key|
    fn = fields[key]
    [key, fn ? fn.call : nil]
  end.to_h
end

def get_rewards(reward_id)
  return nil unless reward_id
  @droppackage_config ||= load_file("#{DATAMINE_PATH}/#{BINDATA}/drop/droppackage.json")
  return nil if @droppackage_config[reward_id].nil?

  rewards = []
  @droppackage_config[reward_id]["DropPreview"].each do |reward|
    item = get_item_info(reward["Key"], [:id, :name, :icon, :rarity])
    next unless item[:id]
    rewards << {
      item: item,
      count: reward["Value"],
    }
  end
  rewards
end