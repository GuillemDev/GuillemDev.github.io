window.SITE = {
  name: "Guillem Martínez Aparicio",
  tagline: "GAMEPLAY & CAMERA PROGRAMMER · CINEMATIC & TECHNICAL DESIGNER · TECHNICAL ARTIST",
  status: "Indie Dev Day 2026 Nominee · Game Design & Development at CITM–UPC · Open to Internships",

  // Background hero video: accepts any YouTube URL/ID (automatically muted & looped) or a local MP4 path
  heroVideo: {
    type: "youtube",
    src: "https://www.youtube.com/watch?v=kG2pwS_ptjM",
    poster: ""
  },

  // Quick-action buttons in the hero (leave url: "" on any item you want to hide)
  heroLinks: [
    { label: "All Projects", url: "projects.html", primary: true },
    { label: "GitHub", url: "https://github.com/GuillemDev" },
    { label: "LinkedIn", url: "https://linkedin.com/in/guillem-martinez-aparicio" },
    { label: "itch.io", url: "https://guillemdev.itch.io" },
    { label: "CV (PDF)", url: "" } // e.g. "assets/CV-Guillem-Martinez.pdf" once uploaded
  ],

  aboutQuote: "Play and responsibility are two sides of the same coin.\nFinding or creating an environment where both are integrated is always my ultimate goal.",
  about: "I am a Game Design & Development student at CITM–UPC (Barcelona) focused on bridging real-time programming and visual storytelling. With hands-on experience building custom C++/OpenGL engines, camera systems, and interactive narrative tools, I aim to craft expressive camera work and cinematic experiences in games.",

  email: "guillem.ma.dev@gmail.com",
  links: [
    { label: "GitHub", url: "https://github.com/GuillemDev" },
    { label: "LinkedIn", url: "https://linkedin.com/in/guillem-martinez-aparicio" },
    { label: "itch.io", url: "https://guillemdev.itch.io" }
  ]
};

/*
  PROJECT TEMPLATE (copy & paste inside window.PROJECTS below):
  {
    title: "Project Title",
    subtitle: "Engine · Team Size · Year",
    priority: 10,                                  // Lower number = appears higher on the page (1 is top)
    top3: false,                                   // true = featured on Home & Top 3 Projects page
    engine: "Unreal Engine",                       // e.g. "Custom Engine", "Unity", "Unreal Engine", "Godot"
    roles: ["Design", "Art"],                      // Any of: "Art", "Design", "Programming", "Narrative", "Direction & Production"
    roleDetails: "Cinematic Designer, Scripter",   // Optional: your exact responsibilities on this project
    description: "First paragraph.\n\nSecond paragraph.",
    media: { type: "youtube", src: "VIDEO_ID", alt: "Video description" },
    links: {                                       // Optional: remove or leave empty "" to hide any button
      github: "",
      itch: "",
      steam: ""
    }
  },
*/

window.PROJECTS = [
  {
    title: "Fable Of The Eclipse",
    subtitle: "Nominee Best Academic Game at Indie Dev Day · Custom Engine · Class Project · 2026",
    priority: 1,
    top3: true,
    engine: "Custom Engine",
    roles: ["Direction & Production", "Programming", "Design"],
    roleDetails: "Producer, Director, Camera Programmer, UI Programmer",
    description: "As a class of 15 people and 4 months of development, we created an amazing experience that was nominated at Indie Dev Day 2026 in Barcelona. We considered it a huge win given that we were competing against bigger, more experienced teams, all while being the only ones developing our own engine for the game using Open GL and ImGui.",
    media: { type: "youtube", src: "kG2pwS_ptjM", alt: "Release Trailer Video" },
    links: {
      itch: "https://mini-knight-studio.itch.io/fable-of-the-eclipse"
    }
  },
  {
    title: "Pokemon Pinball",
    subtitle: "C++ · SDL · Physics Module using Box 2D · Team of 4 · 2024",
    priority: 2,
    top3: true,
    engine: "Custom Engine",
    roles: ["Programming", "Design"],
    roleDetails: "Programmer & Designer",
    description: "While doing physics in our game development degree, we made a recreation of Pokemon Pinball. The project was done in C++, using both SDL and a physics module we made ourselves which uses Box 2D.",
    media: { type: "youtube", src: "DyDAaRAgE8Q", alt: "Gameplay Video" }
  },
  {
    title: "The Record Of Lies: Crown's Formation",
    subtitle: "C++ · SDL · Team of 4 · 2024",
    priority: 3,
    top3: true,
    engine: "Custom Engine",
    roles: ["Programming", "Design", "Narrative"],
    roleDetails: "Programmer, Designer, Writer",
    description: "To expand our knowledge in SDL and C++ our degree tested us by having to create a game that has an original modularity that pushes our limits, in this case, we chose narrative. Specifically, we developed a 2D RPG that uses a narrative interface with nodes that stores all the ramified dialogues in .json and later the game reads them to provide an immersive storytelling we also wrote on our own.",
    media: { type: "youtube", src: "gEqkvucs0xE", alt: "Gameplay Video" }
  },
  {
    title: "Multiplayer Simulator (Lobby & Scenes)",
    subtitle: "Multiplayer · Custom Net-Code · Team of 4 · 2026",
    priority: 4,
    top3: false,
    engine: "Unity",
    roles: ["Programming"],
    roleDetails: "Game Loop Programming, Interactable Objects Programming, Ping Programming, Kick Commands Programming",
    description: "On the Network & Multiplayer Games subject in our degree, we made an implementation of the teached concepts, even though we used Unity for the Game Simulator, we did not use any of the network helpers from Unity and we programmed them ourselves to better learn the concepts.",
    media: { type: "youtube", src: "n-9HEO0h5oY", alt: "Recorded with a single computer." }
  },
  {
    title: "Poke AR",
    subtitle: "Augmented Reality · Team of 4 · 2026",
    priority: 5,
    top3: false,
    engine: "Unity",
    roles: ["Programming", "Design"],
    roleDetails: "Pokeball Mechanic Design & Programming, Plane Detection Programming",
    description: "This project is a recreation of a Pokédex but with the turn that we use Unity AR Foundations to provoke the feeling that instead of a mobile phone, you have a device from the Pokemon world. The aim was learning about the implementations of AR while doing a game that detects real cards like in Invizimals, all within the Pokemon world.",
    media: { type: "youtube", src: "ctDrizS42F0", alt: "Guide-through recorded in vertical format." }
  },
  {
    title: "Punch Them All",
    subtitle: "Virtual Reality · Team of 3 · 2026",
    priority: 6,
    top3: false,
    engine: "Unity",
    roles: ["Programming", "Design"],
    roleDetails: "Game Loop Programming, Integrated UI Design & Programming",
    description: "This project is a recreation of a game mode inside Wii Sports but in VR. The objective of the game is to destroy as many punching bags as possible before running out of time. All, with our little touch of personalization.",
    media: { type: "youtube", src: "4vkUoSXss8c", alt: "Gameplay recorded in Meta Quest 2 glasses." }
  },
  {
    title: "Ninja Bros",
    subtitle: "First Project Ever · Single Dev · GDScript · Godot V3 · 2020",
    priority: 7,
    top3: false,
    engine: "Godot",
    roles: ["Programming", "Design"],
    roleDetails: "Solo Developer",
    description: "As my first ever introduction to the world of both game development and coding, discarding scratch, I did a project test based on the learnings of youtube videos. At that time it took me 6 months to accomplish. Though it ended up in a product with many bugs, I was able to explore many of the systems inside godot and figured out how to make a 3-level platformer game with a boss and a screen system that allowed to restart from the level you were in upon death.",
    media: { type: "youtube", src: "qwnD5zJ1Oz4", alt: "Project Showcase" }
  },
  {
    title: "Research Work",
    subtitle: "Research · Team of 2 · GDScript · Godot V3 · 2021",
    priority: 8,
    top3: false,
    engine: "Godot",
    roles: ["Programming"],
    roleDetails: "Co-Researcher & Programmer",
    description: "As a research work for highschool we chose to look up for optimization methods used in videogame development. At that time we looked up for two different methods in which we tested the computer performance to see the difference: Experiment 1: Loading and unloading regions of a map when the character is out of them. Experiment 2: Hiding and pausing the render of entities that exit the screen.",
    media: { type: "image", src: "assets/images/tr-experiment.png.png", alt: "Experiment Showcase" }
  }
];