export interface DesignSpecs {
  material: string
  finish: string
  treadMaterial: string
  railing: string
}

export interface Design {
  title: string
  description: string
  image: string
  specs: DesignSpecs
}

export const monoBeamDesigns: Design[] = [
  {
    title: "Angle ARC",
    description: "A bold, angular mono-beam design that makes a striking statement with its black central beam and glass railings.",
    image: "/images/Photos/Generated Image March 18, 2026 - 3_43PM.jpg",
    specs: {
      material: "Mild Steel",
      finish: "Powder Coat",
      treadMaterial: "Variety to Choose from",
      railing: "10mm tempered glass with stainless steel hardware"
    }
  },
  {
    title: "Minimalistic ARC",
    description: "Clean lines and subtle curves create a sleek, contemporary mono-beam look enhanced by natural light.",
    image: "/images/Photos/Minimalistic ARC Set 10 Photo 3.jpeg",
    specs: {
      material: "Mild Steel",
      finish: "Powder Coat",
      treadMaterial: "Variety to Choose from",
      railing: "10mm tempered glass with stainless steel hardware"
    }
  },
  {
    title: "Tower ARC",
    description: "Ultra-modern floating mono-beam design with integrated lighting and minimalist glass railings.",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Tower%20ARC.jpg-F9LKDHT7XblzZp8YRji1x4YasuTseG.jpeg",
    specs: {
      material: "Mild Steel",
      finish: "Powder Coat",
      treadMaterial: "Variety to Choose from",
      railing: "10mm tempered glass with stainless steel hardware"
    }
  },
  {
    title: "Seamless ARC",
    description: "Industrial-chic mono-beam design with smooth transitions between elements for a cohesive look.",
    image: "/images/Photos/Seamless ARC Set 1 Photo 2.jpeg",
    specs: {
      material: "Mild Steel",
      finish: "Powder Coat",
      treadMaterial: "Variety to Choose from",
      railing: "10mm tempered glass with stainless steel hardware"
    }
  },
  {
    title: "Classic ARC",
    description: "A perfect blend of form and function featuring an exposed mono-beam structure and floating wooden treads.",
    image: "/images/Classic ARC/4.jpg",
    specs: {
      material: "Mild Steel",
      finish: "Powder Coat",
      treadMaterial: "Variety to Choose from",
      railing: "10mm tempered glass with stainless steel hardware"
    }
  },
  {
    title: "ZigZag ARC",
    description: "A dynamic, geometric mono-beam design featuring a distinctive zigzag pattern that creates visual interest and modern architectural appeal.",
    image: "/images/ZigZag ARC/ZigZag ARC AI (1).png",
    specs: {
      material: "Mild Steel",
      finish: "Powder Coat",
      treadMaterial: "Variety to Choose from",
      railing: "10mm tempered glass with stainless steel hardware"
    }
  },
] 