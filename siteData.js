export const imageUrls = {
  hero: "https://images.unsplash.com/photo-1547609434-b732edfee020?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA4Mzl8MHwxfHNlYXJjaHwzfHx3b29kd29ya2luZyUyMGNyYWZ0c21hbiUyMGNhcnBlbnRyeSUyMHdvcmtzaG9wfGVufDB8fHx8MTc4ODA2MjcxNHww&ixlib=rb-4.1.0&q=85",

  joinery: "https://images.unsplash.com/photo-1497219055242-93359eeed651?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA4Mzl8MHwxfHNlYXJjaHw0fHx3b29kd29ya2luZyUyMGNyYWZ0c21hbiUyMGNhcnBlbnRyeSUyMHdvcmtzaG9wfGVufDB8fHx8MTc4ODA2MjcxNHww&ixlib=rb-4.1.0&q=85",

  lathe: "https://images.unsplash.com/photo-1611021061285-16c871740efa?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA4Mzl8MHwxfHNlYXJjaHwyfHx3b29kd29ya2luZyUyMGNyYWZ0c21hbiUyMGNhcnBlbnRyeSUyMHdvcmtzaG9wfGVufDB8fHx8MTc4ODA2MjcxNHww&ixlib=rb-4.1.0&q=85",

  dining: "https://images.unsplash.com/photo-1511190404154-700f574540f2?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1NzZ8MHwxfHNlYXJjaHwxfHx3YWxudXQlMjBkaW5pbmclMjB0YWJsZSUyMGludGVyaW9yJTIwYXJjaGl0ZWN0dXJhbHxlbnwwfHx8fDE3ODgwNjI3MjF8MA&ixlib=rb-4.1.0&q=85",

  pencil: "https://images.unsplash.com/photo-1659930087003-2d64e33181f7?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA4Mzl8MHwxfHNlYXJjaHwxfHx3b29kd29ya2luZyUyMGNyYWZ0c21hbiUyMGNhcnBlbnRyeSUyMHdvcmtzaG9wfGVufDB8fHx8MTc4ODA2MjcxNHww&ixlib=rb-4.1.0&q=85",

  interior: "https://images.unsplash.com/photo-1779218449605-792bf0bef5e0?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1NzZ8MHwxfHNlYXJjaHwyfHx3YWxudXQlMjBkaW5pbmclMjB0YWJsZSUyMGludGVyaW9yJTIwYXJjaGl0ZWN0dXJhbHxlbnwwfHx8fDE3ODgwNjI3MjF8MA&ixlib=rb-4.1.0&q=85",
};

export const whatsappNumber = "919876543210";

export function whatsappUrl(message) {
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
}