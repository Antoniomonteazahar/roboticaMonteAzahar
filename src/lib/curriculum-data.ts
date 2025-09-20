export interface Unit {
  id: string;
  title: string;
  description: string;
  resourceLink: string;
}

export interface Cycle {
  id: string;
  slug: string;
  title: string;
  grades: string;
  robot: 'mTiny' | 'Codey Rocky' | 'Lego Spike Prime';
  imageId: 'mtiny' | 'codey-rocky' | 'lego-spike';
  units: Unit[];
}

export const curriculumData: Cycle[] = [
  {
    id: '1',
    slug: '1-2-primaria',
    title: 'Primer Ciclo',
    grades: '1º y 2º de Primaria',
    robot: 'mTiny',
    imageId: 'mtiny',
    units: [
      {
        id: '1-1',
        title: 'Introducción a mTiny',
        description: 'Conoce a mTiny y aprende los movimientos básicos. Explora el mapa interactivo y los comandos con el lápiz controlador.',
        resourceLink: 'https://www.makeblock.com/steam-kits/mtiny',
      },
      {
        id: '1-2',
        title: 'Creando Secuencias',
        description: 'Aprende a programar secuencias de movimiento para que mTiny siga un camino y llegue a un destino.',
        resourceLink: 'https://education.makeblock.com/help/mblock-block-based-editor/mtiny/',
      },
      {
        id: '1-3',
        title: 'Mi Primera Historia',
        description: 'Usa las tarjetas de emoción y los sonidos para crear una pequeña historia con mTiny como protagonista.',
        resourceLink: 'https://www.makeblock.com/steam-kits/mtiny',
      },
    ],
  },
  {
    id: '2',
    slug: '3-4-primaria',
    title: 'Segundo Ciclo',
    grades: '3º y 4º de Primaria',
    robot: 'Codey Rocky',
    imageId: 'codey-rocky',
    units: [
      {
        id: '2-1',
        title: 'Hola, Codey Rocky!',
        description: 'Descubre las partes de Codey Rocky y programa tus primeros mensajes y animaciones en su pantalla LED.',
        resourceLink: 'https://www.makeblock.com/steam-kits/codey-rocky',
      },
      {
        id: '2-2',
        title: 'Sensores en Acción',
        description: 'Experimenta con los sensores de luz y sonido. Programa a Codey para que reaccione a su entorno.',
        resourceLink: 'https://education.makeblock.com/help/mblock-block-based-editor/codey-rocky/',
      },
      {
        id: '2-3',
        title: 'Sigue la Línea',
        description: 'Utiliza el sensor de color para programar a Rocky para que siga una línea negra en el suelo.',
        resourceLink: 'https://www.makeblock.com/steam-kits/codey-rocky',
      },
    ],
  },
  {
    id: '3',
    slug: '5-6-primaria',
    title: 'Tercer Ciclo',
    grades: '5º y 6º de Primaria',
    robot: 'Lego Spike Prime',
    imageId: 'lego-spike',
    units: [
      {
        id: '3-1',
        title: 'Construye y Programa',
        description: 'Monta tu primer robot con Lego Spike Prime y programa movimientos básicos usando el entorno de programación por bloques.',
        resourceLink: 'https://education.lego.com/es-es/products/lego-education-spike-prime-set/45678',
      },
      {
        id: '3-2',
        title: 'El Brazo Robótico',
        description: 'Diseña y programa un brazo robótico capaz de coger y mover objetos pequeños usando motores y sensores.',
        resourceLink: 'https://education.lego.com/es-es/lessons?products=SPIKE%E2%84%A2+Prime',
      },
      {
        id: '3-3',
        title: 'Misión: Superar Obstáculos',
        description: 'Equipa tu robot con un sensor de distancia y prográmalo para que navegue por un circuito evitando obstáculos.',
        resourceLink: 'https://education.lego.com/es-es/products/lego-education-spike-prime-set/45678',
      },
    ],
  },
];
