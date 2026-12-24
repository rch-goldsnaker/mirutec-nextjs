export const demoProjects = [
  {
    id: "dental",
    name: "Lúmina Dental",
    group: "business",
    host: "dental.mirutec.net",
    managementPath: "/recepcion/",
  },
  {
    id: "comercio",
    name: "NODO · Comercio",
    group: "business",
    host: "comercio.mirutec.net",
    managementPath: "/comercial/",
  },
  {
    id: "miga",
    name: "Miga · Restaurante",
    group: "business",
    host: "restaurante.mirutec.net",
    managementPath: "/cocina/",
  },
  {
    id: "hotel",
    name: "Sora · Hotel",
    group: "business",
    host: "hotel.mirutec.net",
    managementPath: "/recepcion/",
  },
  {
    id: "taller",
    name: "RUTA · Taller",
    group: "business",
    host: "taller.mirutec.net",
    managementPath: "/taller/",
  },
  {
    id: "inmobiliaria",
    name: "UMBRAL · Inmobiliaria",
    group: "business",
    host: "inmobiliaria.mirutec.net",
    managementPath: "/gestion/",
  },
  {
    id: "estancias",
    name: "PAUSA · Estancias",
    group: "business",
    host: "estancias.mirutec.net",
    managementPath: "/anfitrion/",
  },
  {
    id: "landings",
    name: "Mirutec · Landings",
    group: "landings",
    host: "landing.mirutec.net",
  },
  {
    id: "restaurant",
    name: "Mirutec Restaurant",
    group: "immersive",
    host: "restaurant.mirutec.net",
  },
  {
    id: "smarthome",
    name: "Mirutec Home",
    group: "immersive",
    host: "smarthome.mirutec.net",
  },
  {
    id: "smartcar",
    name: "Mirutec Drive",
    group: "immersive",
    host: "smartcar.mirutec.net",
  },
] as const;

export type DemoProject = (typeof demoProjects)[number];
export type DemoGroup = "all" | DemoProject["group"];

export const landingExamples = [
  { id: "alba", name: "ALBA", path: "/alba/" },
  { id: "petalo", name: "PÉTALO", path: "/petalo/" },
  { id: "norte", name: "NORTE", path: "/norte/" },
  { id: "pulso", name: "PULSO", path: "/pulso/" },
  { id: "refugio", name: "REFUGIO", path: "/refugio/" },
  { id: "voltio", name: "VOLTIO", path: "/voltio/" },
  { id: "caudal", name: "CAUDAL", path: "/caudal/" },
] as const;
