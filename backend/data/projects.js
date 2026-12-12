import { projects as sourceProjects } from "../../forside/src/data.js";

export const projects = sourceProjects.map((project) => ({
  id: project.id,
  name: project.name,
  place: project.place,
  homes: project.homes,
  status: project.status,
  price: project.price === "10" ? null : project.price,
}));
