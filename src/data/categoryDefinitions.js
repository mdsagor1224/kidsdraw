// Each category lists real item names (used for titles, sound-out-loud text, and
// as seeds for the procedural line-art generator). Counts match the brief.
export const CATEGORY_DEFINITIONS = [
  {
    slug: 'animals',
    name: 'Animals',
    icon: '🦁',
    color: '#F97316',
    shape: 'animal',
    items: [
      'Lion','Tiger','Elephant','Dog','Cat','Rabbit','Monkey','Giraffe','Panda','Bear',
      'Zebra','Horse','Cow','Sheep','Goat','Pig','Fox','Wolf','Deer','Kangaroo',
      'Koala','Hippo','Rhino','Camel','Squirrel','Hedgehog','Raccoon','Otter','Donkey','Llama',
      'Chimpanzee','Gorilla','Leopard','Cheetah','Buffalo','Moose','Reindeer','Meerkat','Beaver','Skunk',
      'Mouse','Rat','Bat','Porcupine','Armadillo','Sloth','Wombat','Platypus','Hyena','Jaguar',
      'Puma','Lynx','Ox','Bison','Antelope','Gazelle','Warthog','Tapir','Ferret','Weasel',
      'Mole','Chipmunk','Prairie Dog','Badger','Mink','Alpaca','Yak','Ibex','Chinchilla','Guinea Pig',
      'Hamster','Gerbil','Iguana','Chameleon','Gecko','Lizard','Snake','Frog','Toad','Salamander',
      'Crocodile','Alligator','Land Turtle','Tortoise','Snail','Spider','Ant','Garden Ladybug','Caterpillar','Dragonfly',
      'Peacock Animal','Ox Cart','Panther','Cobra','Python','Ram','Buck','Fawn','Otter Pup','Sea Lion Animal'
    ]
  },
  {
    slug: 'birds',
    name: 'Birds',
    icon: '🦜',
    color: '#3B82F6',
    shape: 'bird',
    items: [
      'Parrot','Eagle','Owl','Peacock','Duck','Flamingo','Penguin','Swan','Sparrow','Robin',
      'Woodpecker','Toucan','Hummingbird','Crow','Pigeon','Turkey','Chicken','Rooster','Ostrich','Stork',
      'Crane','Pelican','Seagull','Kingfisher','Cardinal','Bluejay','Falcon','Hawk','Vulture','Cockatoo',
      'Canary','Finch','Puffin','Heron','Goose','Swallow','Dove','Kiwi','Emu','Macaw',
      'Quail','Partridge','Magpie','Albatross','Loon','Roadrunner','Cuckoo','Bittern','Ibis','Lark'
    ]
  },
  {
    slug: 'sea-animals',
    name: 'Sea Animals',
    icon: '🐬',
    color: '#06B6D4',
    shape: 'sea',
    items: [
      'Fish','Dolphin','Whale','Shark','Octopus','Starfish','Seahorse','Crab','Lobster','Jellyfish',
      'Turtle','Seal','Walrus','Stingray','Clownfish','Squid','Eel','Clam','Shrimp','Sea Otter',
      'Orca','Narwhal','Manatee','Puffer Fish','Angel Fish','Swordfish','Anglerfish','Coral','Anemone','Barnacle',
      'Hermit Crab','Sea Urchin','Manta Ray','Hammerhead Shark','Tuna','Salmon','Goldfish','Sea Lion','Sea Turtle','Sponge',
      'Nautilus','Sea Slug','Mussel','Oyster','Scallop','Cuttlefish','Krill','Flounder','Guppy','Piranha'
    ]
  },
  {
    slug: 'flowers-nature',
    name: 'Flowers & Nature',
    icon: '🌸',
    color: '#EC4899',
    shape: 'flower',
    items: [
      'Rose','Sunflower','Tulip','Daisy','Lily','Orchid','Lotus','Daffodil','Poppy','Iris',
      'Hibiscus','Marigold','Violet','Carnation','Peony','Lavender','Dandelion','Cherry Blossom','Cactus','Bonsai Tree',
      'Oak Tree','Palm Tree','Pine Tree','Mushroom','Clover','Fern','Bamboo','Grass Blade','Bush','Vine',
      'Rainbow','Cloud','Sun','Moon','Star','Raindrop','Snowflake','Mountain','Volcano','Waterfall',
      'River','Lake','Beach','Forest','Meadow','Cave','Island','Desert Dune','Leaf','Acorn'
    ]
  },
  {
    slug: 'fruits-vegetables',
    name: 'Fruits & Vegetables',
    icon: '🍎',
    color: '#22C55E',
    shape: 'fruit',
    items: [
      'Apple','Banana','Orange','Strawberry','Grapes','Watermelon','Pineapple','Mango','Cherry','Peach',
      'Pear','Kiwi Fruit','Lemon','Lime','Blueberry','Raspberry','Coconut','Papaya','Pomegranate','Fig',
      'Plum','Apricot','Avocado','Carrot','Potato','Tomato','Broccoli','Corn','Pumpkin','Onion',
      'Garlic','Cucumber','Pepper','Eggplant','Cabbage','Lettuce','Peas','Beans','Radish','Beet',
      'Celery','Zucchini','Spinach','Sweet Potato','Cauliflower','Mushroom Veg','Asparagus','Artichoke','Ginger','Turnip'
    ]
  },
  {
    slug: 'vehicles',
    name: 'Vehicles',
    icon: '🚗',
    color: '#EF4444',
    shape: 'vehicle',
    items: [
      'Car','Truck','Bus','Bicycle','Motorcycle','Train','Airplane','Helicopter','Boat','Ship',
      'Submarine','Rocket','Fire Truck','Police Car','Ambulance','Tractor','Excavator','Crane Truck','Race Car','Van',
      'Scooter','Skateboard','Hot Air Balloon','Sailboat','Ferry','Taxi','School Bus', 'Garbage Truck','Tow Truck','Cement Mixer',
      'Tank','Jet','Cruise Ship','Canoe','Kayak','Segway','Golf Cart','Monster Truck','Trolley','Cable Car',
      'Snowmobile','Jeep','Limousine','Pickup Truck','Bulldozer','Forklift','Dump Truck','Convertible','Camper Van','Tricycle'
    ]
  },
  {
    slug: 'alphabet-numbers',
    name: 'Alphabet & Numbers',
    icon: '🔤',
    color: '#8B5CF6',
    shape: 'letter',
    items: [
      'A','B','C','D','E','F','G','H','I','J','K','L','M','N','O','P','Q','R','S','T','U','V','W','X','Y','Z',
      '0','1','2','3','4','5','6','7','8','9','10','+','-','=','?','!','&','@','#','%',
      'Ten Frame','Number Line','Addition','Counting Blocks','Clock Face'
    ]
  },
  {
    slug: 'fun-objects-shapes',
    name: 'Fun Objects & Shapes',
    icon: '⭐',
    color: '#F59E0B',
    shape: 'object',
    items: [
      'Circle','Square','Triangle','Rectangle','Star','Heart','Diamond','Oval','Pentagon','Hexagon',
      'House','Balloon','Kite','Umbrella','Ice Cream','Cupcake','Birthday Cake','Gift Box','Teddy Bear','Robot',
      'Rocket Ship','Crown','Clock','Backpack','Book','Pencil','Paint Palette','Camera','Guitar','Drum',
      'Soccer Ball','Basketball','Kite Flying','Sandcastle','Snowman','Christmas Tree','Jack-o-Lantern','Butterfly','Ladybug','Bee',
      'Rainbow Arch','Rocket Fire','Superhero Mask','Crown Jewel','Party Hat','Trophy','Puzzle Piece','Key','Lock','Anchor',
      'Lightbulb','Magnet','Telescope','Microscope','Compass','Hourglass','Candle','Lantern','Mailbox','Suitcase',
      'Wagon','Wheelbarrow','Ladder','Toolbox','Hammer','Paintbrush','Scissors','Ruler','Calculator','Globe',
      'Envelope','Stamp','Newspaper','Bell','Whistle','Flag','Banner','Medal','Ribbon','Bow',
      'Mitten','Sock','Shoe','Hat','Scarf','Sunglasses','Watch','Ring','Necklace','Bracelet',
      'Piggy Bank','Coin','Wallet','Shopping Bag','Cart','Basket','Jar','Bottle','Cup','Teapot'
    ]
  }
]
