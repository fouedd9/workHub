import StyleDictionary from "style-dictionary";

const sd = new StyleDictionary({
  source: ["src/**/*.json"],
  platforms: {
    css: {
      transformGroup: "css",
      buildPath: "dist/",
      files: [
        {
          destination: "variables.css",
          format: "css/variables",
        },
      ],
    },
  },
});

await sd.buildAllPlatforms();
