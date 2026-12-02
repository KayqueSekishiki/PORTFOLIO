import { ProjectCategory } from "@/types/project";
import type { IconType } from "react-icons";
import type { StaticImageData } from "next/image";
import { FaNodeJs, FaSass } from "react-icons/fa6";

import { SiExpress, SiGit, SiPostgresql, SiReact } from "react-icons/si";

import {
  TbBrandJavascript,
  TbBrandNextjs,
  TbBrandNodejs,
  TbBrandPrisma,
  TbBrandRadixUi,
  TbBrandReact,
  TbBrandReactNative,
  TbBrandTailwind,
  TbBrandTypescript,
} from "react-icons/tb";

import emBreve from "@/assets/em-breve.jpg";
import isadoramatos from "@/assets/projects/isadoramatos.png";
import vintagebarber from "@/assets/projects/vintagebarber.png";
import mytermoo from "@/assets/projects/mytermoo.jpg";
import recebecerto from "@/assets/projects/recebecerto.jpg";
import { RiJavascriptLine } from "react-icons/ri";

export const projectConfig = [
  {
    id: 1,
    category: "web",
    image: isadoramatos,
    technologies: [TbBrandNextjs, SiReact, TbBrandTypescript, FaSass],
    link: "https://isadoramatos.vercel.app/",
  },

  {
    id: 2,
    category: "web",
    image: vintagebarber,
    technologies: [
      TbBrandNextjs,
      TbBrandTypescript,
      TbBrandTailwind,
      TbBrandPrisma,
      TbBrandRadixUi,
      TbBrandReact,
    ],
    link: "https://ks-vintage-barber.vercel.app/",
    github: "https://github.com/KayqueSekishiki/vintage-barber",
  },

  {
    id: 3,
    category: "games",
    image: mytermoo,
    technologies: [TbBrandReact, TbBrandJavascript],
    github: "https://github.com/KayqueSekishiki/myTermoo",
    link: "https://ks-mytermoo.vercel.app/",
  },

  {
    id: 4,
    category: "web",
    image: recebecerto,
    technologies: [TbBrandReact, TbBrandNodejs, SiExpress, SiPostgresql],
    link: "https://ks-recebecerto.vercel.app/",
  },

  //   {
  //     id: 5,
  //     category: "web",
  //     image: emBreve,
  //     technologies: [TbBrandNextjs, SiReact, RiJavascriptLine, FaSass],
  //     link: "#",
  //   },

  //   {
  //     id: 6,
  //     category: "mobile",
  //     image: emBreve,
  //     technologies: [TbBrandReactNative, DiSqllite],
  //     link: "#",
  //   },

  //   {
  //     id: 7,
  //     category: "games",
  //     image: emBreve,
  //     technologies: [TbBrandUnity, SiGit],
  //     github: "#",
  //     link: "#",
  //   },

  //   {
  //     id: 8,
  //     category: "web",
  //     image: emBreve,
  //     technologies: [TbBrandNextjs, SiNestjs, SiPostgresql, SiPrisma],
  //     link: "#",
  //   },

  //   {
  //     id: 9,
  //     category: "web",
  //     image: emBreve,
  //     technologies: [
  //       TbBrandVite,
  //       SiReact,
  //       TbBrandTypescript,
  //       TbBrandRedux,
  //       SiExpress,
  //     ],
  //     github: "#",
  //     link: "#",
  //   },

  //   {
  //     id: 10,
  //     category: "games",
  //     image: emBreve,
  //     technologies: [SiGodotengine, SiGit],
  //     link: "#",
  //   },

  //   {
  //     id: 11,
  //     category: "web",
  //     image: emBreve,
  //     technologies: [TbBrandNextjs, SiReact, RiJavascriptLine, FaSass],
  //     link: "#",
  //   },

  {
    id: 12,
    category: "games",
    image: emBreve,
    technologies: [SiReact, RiJavascriptLine, FaSass],
    github: "https://github.com/KayqueSekishiki",
    link: "#",
  },

  {
    id: 13,
    category: "mobile",
    image: emBreve,
    technologies: [TbBrandReactNative, SiPostgresql],
    github: "https://github.com/KayqueSekishiki",
    link: "#",
  },

  {
    id: 14,
    category: "others",
    image: emBreve,
    technologies: [SiGit, FaNodeJs],
    github: "https://github.com/KayqueSekishiki",
    link: "#",
  },
] satisfies {
  id: number;
  category: ProjectCategory;
  image: StaticImageData;
  technologies: IconType[];
  link: string;
  github?: string;
}[];
