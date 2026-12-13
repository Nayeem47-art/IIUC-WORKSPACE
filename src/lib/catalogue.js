import catalogue from "@/data/catalogue";

export const stats = (() => {
  let departments = 0, courses = 0;
  catalogue.forEach((f) => f.departments.forEach((d) => {
    departments++;
    d.semesters.forEach((s) => s.courses.forEach((c) => { courses += c.options ? c.options.length : 1; }));
  }));
  return { faculties: catalogue.length, departments, courses };
})();

// Every note stores its place in the catalogue inside the title: "Faculty / Dept / Sem / Course :: My title"
export const makePath = (...parts) => parts.join(" / ");
export const SEP = " :: ";
export const packTitle = (path, title) => (path ? path + SEP + title : title);
export const parseTitle = (raw = "") => {
  const i = raw.indexOf(SEP);
  return i > 0 ? { path: raw.slice(0, i), title: raw.slice(i + SEP.length) } : { path: "", title: raw };
};
