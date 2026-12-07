import { defineConfig } from "vite";
import { fileURLToPath, URL } from "node:url";

const page = (path) => fileURLToPath(new URL(path, import.meta.url));

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        home: page("./index.html"),
        about: page("./about.html"),
        projects: page("./projects.html"),
        courses: page("./courses.html"),
        cv: page("./cv.html"),
        contact: page("./contact.html"),
        "course-python-cli": page("./courses/python-and-cli.html"),
        "course-machine-learning": page("./courses/machine-learning.html"),
      },
    },
  },
});
