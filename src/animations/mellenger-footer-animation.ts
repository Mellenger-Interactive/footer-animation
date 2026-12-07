import Matter, {
  Vector,
  IChamferableBodyDefinition,
  IRendererOptions,
} from "matter-js";
import * as polyDecomp from "poly-decomp";
import { handleCanvasResize, handleFooterObjectResize } from "../utils/resize";

interface ICustomBodyDefinition extends IChamferableBodyDefinition {
  url?: string;
}

interface Sizes {
  [key: string]: { width: number; height: number };
}

interface ColorMap {
  [key: string]: string;
}

interface StaffMember {
  image: string;
}

export function MellengerFooterAnimation(containerId: string) {
  const Engine = Matter.Engine,
    Render = Matter.Render,
    Runner = Matter.Runner,
    Bodies = Matter.Bodies,
    Events = Matter.Events,
    Composite = Matter.Composite,
    Mouse = Matter.Mouse,
    MouseConstraint = Matter.MouseConstraint,
    Body = Matter.Body,
    Common = Matter.Common;

  Common.setDecomp(polyDecomp);

  const footerOutlineVertices: Vector[][] = [
    [
      {
        x: 98.5,
        y: 1.0,
      },
      {
        x: 6.0,
        y: 1.0,
      },
      {
        x: 1.0,
        y: 1.0,
      },
      {
        x: 1.0,
        y: 294.5,
      },
      {
        x: 1340.5,
        y: 294.5,
      },
      {
        x: 1340.5,
        y: 284.0,
      },
      {
        x: 1340.5,
        y: 148.0,
      },
      {
        x: 1340.8276,
        y: 145.0246,
      },
      {
        x: 1355.9886,
        y: 133.7265,
      },
      {
        x: 1375.5,
        y: 133.0,
      },
      {
        x: 1375.5,
        y: 53.0,
      },
      {
        x: 1350.5,
        y: 53.0,
      },
      {
        x: 1336.2039,
        y: 58.0475,
      },
      {
        x: 1322.5897,
        y: 72.5288,
      },
      {
        x: 1322.0,
        y: 73.5,
      },
      {
        x: 1322.0,
        y: 53.0,
      },
      {
        x: 1252.0,
        y: 53.0,
      },
      {
        x: 1252.0,
        y: 85.0,
      },
      {
        x: 1241.7128,
        y: 72.3458,
      },
      {
        x: 1225.288,
        y: 61.0479,
      },
      {
        x: 1206.6373,
        y: 53.9201,
      },
      {
        x: 1187.022,
        y: 50.1135,
      },
      {
        x: 1168.0,
        y: 49.0,
      },
      {
        x: 1167.0659,
        y: 49.0055,
      },
      {
        x: 1147.2433,
        y: 51.3679,
      },
      {
        x: 1128.2505,
        y: 57.5442,
      },
      {
        x: 1110.8174,
        y: 67.2582,
      },
      {
        x: 1110.5,
        y: 67.5,
      },
      {
        x: 1110.5,
        y: 18.5,
      },
      {
        x: 1062.0,
        y: 18.5,
      },
      {
        x: 1059.8995,
        y: 18.5363,
      },
      {
        x: 1040.8311,
        y: 23.7392,
      },
      {
        x: 1029.6176,
        y: 39.683,
      },
      {
        x: 1029.0,
        y: 49.0,
      },
      {
        x: 1018.3843,
        y: 49.1421,
      },
      {
        x: 998.4222,
        y: 50.309,
      },
      {
        x: 978.6185,
        y: 53.0508,
      },
      {
        x: 959.2859,
        y: 58.1053,
      },
      {
        x: 941.2185,
        y: 66.5844,
      },
      {
        x: 925.6837,
        y: 79.1132,
      },
      {
        x: 919.5,
        y: 85.0,
      },
      {
        x: 917.3888,
        y: 73.8064,
      },
      {
        x: 904.7094,
        y: 58.7239,
      },
      {
        x: 886.3914,
        y: 50.9706,
      },
      {
        x: 869.0,
        y: 49.0,
      },
      {
        x: 866.5428,
        y: 49.0548,
      },
      {
        x: 847.0388,
        y: 53.1137,
      },
      {
        x: 829.2859,
        y: 62.2177,
      },
      {
        x: 822.5,
        y: 67.5,
      },
      {
        x: 822.5,
        y: 49.0,
      },
      {
        x: 752.0,
        y: 49.0,
      },
      {
        x: 752.0,
        y: 108.0,
      },
      {
        x: 751.2256,
        y: 104.6976,
      },
      {
        x: 743.0063,
        y: 86.5454,
      },
      {
        x: 730.1777,
        y: 71.2762,
      },
      {
        x: 713.8705,
        y: 59.79,
      },
      {
        x: 695.2733,
        y: 52.551,
      },
      {
        x: 675.5662,
        y: 49.3203,
      },
      {
        x: 666.5,
        y: 49.0,
      },
      {
        x: 655.587,
        y: 49.4632,
      },
      {
        x: 635.9174,
        y: 52.9283,
      },
      {
        x: 617.2923,
        y: 60.1184,
      },
      {
        x: 600.6088,
        y: 71.0766,
      },
      {
        x: 586.7202,
        y: 85.4104,
      },
      {
        x: 576.5089,
        y: 102.546,
      },
      {
        x: 574.5,
        y: 108.0,
      },
      {
        x: 574.5,
        y: 1.0,
      },
      {
        x: 425.0,
        y: 1.0,
      },
      {
        x: 425.0,
        y: 108.0,
      },
      {
        x: 422.5659,
        y: 97.6156,
      },
      {
        x: 413.3261,
        y: 79.9634,
      },
      {
        x: 399.3592,
        y: 65.7461,
      },
      {
        x: 382.0012,
        y: 55.9307,
      },
      {
        x: 362.7725,
        y: 50.5766,
      },
      {
        x: 343.0,
        y: 49.0,
      },
      {
        x: 342.8583,
        y: 49.0002,
      },
      {
        x: 322.9421,
        y: 50.577,
      },
      {
        x: 303.6177,
        y: 55.6128,
      },
      {
        x: 285.7015,
        y: 64.4173,
      },
      {
        x: 270.108,
        y: 76.8755,
      },
      {
        x: 257.6904,
        y: 92.4968,
      },
      {
        x: 250.5,
        y: 108.0,
      },
      {
        x: 250.5,
        y: 1.0,
      },
      {
        x: 151.5,
        y: 1.0,
      },
      {
        x: 121.5,
        y: 77.5,
      },
    ],
  ];

  // const footerAnimation = () => {
  const initialBodyPositions = [];

  // Engine
  const engine = Engine.create({
    positionIterations: 10,
    velocityIterations: 8,
    timing: {
      timeScale: 1,
    },
  });

  function updateEngine() {
    const fixedTimestep = 1000 / 80;
    Engine.update(engine, fixedTimestep);

    requestAnimationFrame(updateEngine);
  }

  requestAnimationFrame(updateEngine);

  engine.world.gravity.y = 0;

  // Renderer
  const div = document.querySelector("#footer-wrap") as HTMLElement;
  if (!div) {
    throw new Error("Container div not found");
  }

  const canvasWidth = document.documentElement.clientWidth;
  const canvasHeight = div.offsetHeight;

  const render = Render.create({
    element: document.getElementById(containerId) as HTMLElement,
    engine: engine,
    options: {
      width: canvasWidth,
      height: canvasHeight,
      wireframes: false,
      pixelRatio: 2,
      background: "#0031AF",
    } as IRendererOptions,
  });

  // Walls: thick and placed just outside the edges, so fast throws can't pass through them.
  // The top wall sits well above the buttons' starting positions (they start up to 450px
  // above the footer and drop in when you reach the bottom of the page).
  const wall = 1000;
  const wallOptions = { isStatic: true, render: { visible: false } };
  const topWall = Bodies.rectangle(canvasWidth / 2, -800 - wall / 2, canvasWidth + wall * 2, wall, wallOptions);
  const bottomWall = Bodies.rectangle(canvasWidth / 2, canvasHeight + wall / 2, canvasWidth + wall * 2, wall, wallOptions);
  const leftWall = Bodies.rectangle(-wall / 2, canvasHeight / 2 - 400, wall, canvasHeight + 2000, wallOptions);
  const rightWall = Bodies.rectangle(canvasWidth + wall / 2, canvasHeight / 2 - 400, wall, canvasHeight + 2000, wallOptions);
  Composite.add(engine.world, [topWall, bottomWall, leftWall, rightWall]);

  //Logo
  const logoHeight = canvasWidth / 5;
  const logo = Bodies.rectangle(
    canvasWidth / 2,
    canvasHeight - logoHeight / 2,
    canvasWidth,
    logoHeight,
    {
      restitution: 0,
      friction: 1,
      isStatic: true,
      render: {
        sprite: {
          texture:
            "https://cdn.prod.website-files.com/66f46f702cf0b6ef3be0db49/66fc7bf9e82a4f5109989136_Union.svg",
          xScale: canvasWidth / 1440,
          yScale: canvasWidth / 1440,
        },
      },
    }
  );

  Body.set(logo, "collisionFilter", {
    group: -1,
    category: 2,
    mask: 0,
  });

  const logoOutline = Bodies.fromVertices(
    canvasWidth * 0.62,
    canvasHeight - (canvasWidth / 100) * 10.3,
    footerOutlineVertices,
    {
      restitution: 0,
      friction: 1,
      isStatic: true,
      render: {
        fillStyle: "#0031AF",
      },
    }
  );

  Body.scale(logoOutline, canvasWidth / 1370, canvasWidth / 1370);
  Composite.add(engine.world, [logoOutline, logo]);

  // Shapes
  const sizes: Sizes = {
    xssq: {
      width: 56,
      height: 56,
    },
    smsq: {
      width: 80,
      height: 80,
    },
    mdsq: {
      width: 120,
      height: 120,
    },
    lgsq: {
      width: 200,
      height: 200,
    },
    xsrec: {
      width: 80,
      height: 56,
    },
    smrec: {
      width: 88,
      height: 64,
    },
    mdrec: {
      width: 200,
      height: 96,
    },
    lgrec: {
      width: 200,
      height: 120,
    },
    xlgrec: {
      width: 320,
      height: 200,
    },
  };

  const colours: ColorMap = {
    charcoal: "#1A202C",
    brightAzure: "#327AE0",
    skyBlue: "#5BB0FF",
    lightPeriwinkle: "#BFCCEB",
    paleSkyBlue: "#ADDAE5",
    midnightBlue: "#002072",
  };

  const createBody = (
    hasImage: boolean = true,
    text: string = "",
    x: number,
    y: number,
    size: string,
    colourName: string,
    link: string | null,
    scale: number,
    bodyAngle: number,
    xScale?: number,
    yScale?: number
  ) => {
    const originalSize = sizes[size] || { width: 120, height: 120 };
    const resizedSize = handleFooterObjectResize(originalSize);
    const { width, height, scaleFactor } = resizedSize;

    const colour = colours[colourName];

    const body = Bodies.rectangle(x, y, width, height, {
    density: 10,
    restitution: 0.1,
    friction: 0.4,
    frictionStatic: 0.6,
    frictionAir: 0.02,
    slop: 0.2,
    chamfer: { radius: 1.5 },
    render: {
      fillStyle: colour,
    },
  });
    
    (body as any).url = link;

    if (scale != 1) {
      Body.scale(body, scale, scale);
    }

    Composite.add(engine.world, body);

    Body.setAngle(body, bodyAngle);
    initialBodyPositions.push({
      body,
      x,
      y,
    });

    const bodyText = Bodies.rectangle(
      body.position.x,
      body.position.y,
      Math.max(40, width / 2),
      20,
      {
        restitution: 0.1,
        friction: 1,
        isStatic: true,
        inertia: Infinity,
        frictionAir: 0.5,
        render: {
          sprite: {
            texture: String(
              hasImage ? text : createTextImage(text, colourName)
            ),
            xScale: hasImage ? (xScale || 1) * scaleFactor : 0.75 * scaleFactor,
            yScale: hasImage ? (yScale || 1) * scaleFactor : 0.75 * scaleFactor,
          },
        },
        url: link,
      } as ICustomBodyDefinition
    );

    Body.setPosition(bodyText, {
      x: body.position.x,
      y: body.position.y,
    });

    const collisionGroup = Body.nextGroup(true);
    Body.set(body, "collisionFilter", {
      group: collisionGroup,
      category: 0x0001,
      mask: 0xffff,
    });
    Body.set(bodyText, "collisionFilter", {
      group: collisionGroup,
      category: 0x0001,
      mask: 0xffff,
    });

    Composite.add(engine.world, bodyText);

    //keep bodyText on top of body
    Events.on(engine, "beforeUpdate", function () {
      Body.setPosition(bodyText, {
        x: body.position.x,
        y: body.position.y,
      });
      Body.setAngle(bodyText, body.angle);
    });

    return body;
  };

  const createTextImage = (string: string, colourName: string) => {
    const drawing = document.createElement("canvas");
    drawing.width = 250;
    drawing.height = 200;
    const ctx = drawing.getContext("2d");
    if (!ctx) return;

    // Clear the canvas
    ctx.clearRect(0, 0, drawing.width, drawing.height);

    // Set text properties
    ctx.fillStyle =
      colourName === "charcoal" ||
      colourName === "brightAzure" ||
      colourName === "midnightBlue"
        ? "#fff"
        : "#000";
    ctx.font =
      string === "© 2024 Mellenger Interactive."
        ? "lighter 12pt Hanken Grotesk, sans-serif"
        : "lighter 20pt Hanken Grotesk, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    // Add text to the canvas
    ctx.fillText(string, drawing.width / 2, drawing.height / 2);

    drawing.style.cursor = "pointer";

    return drawing.toDataURL("image/png");
  };

  const links = [
    {
      hasImage: false,
      text: "Services",
      positionX: canvasWidth > 768 ? canvasWidth * 0.1 : canvasWidth * 0.1,
      positionY: -250,
      size: "lgrec",
      color: "brightAzure",
      link: "/services",
      xScale: 0,
      yScale: 0,
    },
    {
      hasImage: false,
      text: "Our work",
      positionX: canvasWidth > 768 ? canvasWidth * 0.7 : canvasWidth * 0.7,
      positionY: -290,
      size: "lgsq",
      color: "skyBlue",
      link: "/our-work",
      xScale: 0,
      yScale: 0,
    },
    {
      hasImage: false,
      text: "About",
      positionX: canvasWidth > 768 ? canvasWidth * 0.3 : canvasWidth * 0.3,
      positionY: -250,
      size: "mdsq",
      color: "paleSkyBlue",
      link: "/about-us",
      xScale: 0,
      yScale: 0,
    },
    {
      hasImage: false,
      text: "Get in touch",
      positionX: canvasWidth > 768 ? canvasWidth * 0.4 : canvasWidth * 0.4,
      positionY: -250,
      size: "lgrec",
      color: "charcoal",
      link: "/contact-us",
    },
    {
      hasImage: false,
      text: "Blog",
      positionX: canvasWidth > 768 ? canvasWidth * 0.5 : canvasWidth * 0.5,
      positionY: -250,
      size: "smsq",
      color: "brightAzure",
      link: "/blog",
      xScale: 0,
      yScale: 0,
    },
    {
      hasImage: false,
      text: "Process",
      positionX: canvasWidth > 768 ? canvasWidth * 0.2 : canvasWidth * 0.2,
      positionY: -250,
      size: "mdrec",
      color: "midnightBlue",
      link: "/services",
      xScale: 0,
      yScale: 0,
    },
    {
      hasImage: false,
      text: "Privacy Policy",
      positionX: canvasWidth > 768 ? canvasWidth * 0.6 : canvasWidth * 0.6,
      positionY: -250,
      size: "mdrec",
      color: "midnightBlue",
      link: "/privacy-policy",
      xScale: 0,
      yScale: 0,
    },
    {
      hasImage: false,
      text: "Cookies",
      positionX: canvasWidth > 768 ? canvasWidth * 0.2 : canvasWidth * 0.2,
      positionY: -450,
      size: "mdsq",
      color: "skyBlue",
      link: "/cookie-giveaway",
      xScale: 0,
      yScale: 0,
    },
    {
      hasImage: false,
      text: "© 2024 Mellenger Interactive.",
      positionX: canvasWidth > 768 ? canvasWidth * 0.9 : canvasWidth * 0.8,
      positionY: canvasHeight * 0.65,
      size: "mdrec",
      color: "lightPeriwinkle",
      link: null,
      xScale: 0,
      yScale: 0,
    },
    {
      hasImage: true,
      text: "https://cdn.prod.website-files.com/66f46f702cf0b6ef3be0db49/66fc829c9758c3e9b1586dae_Social%20icon.svg",
      positionX: canvasWidth > 768 ? canvasWidth * 0.9 : canvasWidth * 0.8,
      positionY: canvasHeight * 0.65 - 100,
      size: "xssq",
      color: "midnightBlue",
      link: "https://www.instagram.com/mellengerinteractive",
      xScale: 1,
      yScale: 1,
    },
    {
      hasImage: true,
      text: "https://cdn.prod.website-files.com/66f46f702cf0b6ef3be0db49/66fc829c9758c3e9b1586d57_Social%20icon-1.svg",
      positionX: canvasWidth > 768 ? canvasWidth * 0.95 : canvasWidth * 0.6,
      positionY: canvasHeight * 0.65 - 100,
      size: "xssq",
      color: "brightAzure",
      link: "https://ca.linkedin.com/company/mellenger-interactive-ltd",
      xScale: 1,
      yScale: 1,
    },
  ];

  links.forEach((link) => {
    createBody(
      link.hasImage,
      link.text,
      link.positionX,
      link.positionY,
      link.size,
      link.color,
      link.link,
      1,
      0,
      link.xScale,
      link.yScale
    );
  });

  const octoboiImage =
    "https://mellenger-interactive.github.io/footer-animation/images/wand.webp";

  const staff: StaffMember[] = [
    {
      image:
        "https://mellenger-interactive.github.io/footer-animation/images/andrew.webp",
    },
    {
      image:
        "https://mellenger-interactive.github.io/footer-animation/images/chino.webp",
    },
    {
      image:
        "https://mellenger-interactive.github.io/footer-animation/images/codt.webp",
    },
    {
      image:
        "https://mellenger-interactive.github.io/footer-animation/images/francois.webp",
    },
    {
      image:
        "https://mellenger-interactive.github.io/footer-animation/images/megan.webp",
    },
    {
      image:
        "https://mellenger-interactive.github.io/footer-animation/images/philippe.webp",
    },
      {
    image:
      "https://mellenger-interactive.github.io/footer-animation/images/hannah.webp",
  },
  {
    image:
      "https://mellenger-interactive.github.io/footer-animation/images/jake.webp",
  },
  ];

  const initialBox = createBody(
    true,
    octoboiImage,
    canvasWidth > 768 ? canvasWidth * 0.8 : canvasWidth * 0.8,
    -250,
    "medsq",
    "paleSkyBlue",
    null,
    1,
    0,
    0.6,
    0.6
  );

  const shuffleArray = <T>(array: T[]): void => {
    for (let i = array.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const temp = array[i];
      array[i] = array[j];
      array[j] = temp;
    }
  };

  let shuffledStaff = [...staff];
  shuffleArray(shuffledStaff);

  let currentStaffIndex = 0;

  const generateStaffBox = (x: number, y: number) => {
    if (currentStaffIndex >= shuffledStaff.length) {
      return null;
    }

    const staffMember = shuffledStaff[currentStaffIndex];

    const staffBox = createBody(
      true,
      staffMember.image,
      x,
      y,
      "mdsq",
      "paleSkyBlue",
      null,
      1,
      0,
      0.6,
      0.6
    );
    currentStaffIndex++;

    return staffBox;
  };
  //Mouse
  // Safety net: if a button still ends up past an edge, put it back inside
  // Safety net: only rescue a button whose centre has actually gone past an edge
  Events.on(engine, "afterUpdate", () => {
    Composite.allBodies(engine.world).forEach((b) => {
      if (b.isStatic || b === mouseConstraint.body) return;
      const outLeft = b.position.x < 0;
      const outRight = b.position.x > canvasWidth;
      const outBottom = b.position.y > canvasHeight;
      if (outLeft || outRight || outBottom) {
        const halfW = (b.bounds.max.x - b.bounds.min.x) / 2;
        const halfH = (b.bounds.max.y - b.bounds.min.y) / 2;
        Body.setPosition(b, {
          x: Math.min(Math.max(b.position.x, halfW), canvasWidth - halfW),
          y: Math.min(b.position.y, canvasHeight - halfH),
        });
        Body.setVelocity(b, { x: 0, y: 0 });
      }
    });
  });
  const mouse = Mouse.create(render.canvas);
  const mouseConstraint = MouseConstraint.create(engine, {
    mouse: mouse,
    constraint: {
      stiffness: 0.08,
      damping: 0.1,
      render: {
        visible: false,
      },
    },
  });

  Composite.add(engine.world, mouseConstraint);

  const mousewheelProperty = (mouseConstraint.mouse as any).mousewheel;
  if (mousewheelProperty) {
    mouseConstraint.mouse.element.removeEventListener(
      "wheel",
      mousewheelProperty
    );
  }

  const mouseDownProperty = (mouseConstraint.mouse as any).mousedown;
  if (mouseDownProperty) {
    mouseConstraint.mouse.element.removeEventListener(
      "touchstart",
      mouseDownProperty
    );
    mouseConstraint.mouse.element.addEventListener(
      "touchstart",
      mouseDownProperty,
      { passive: true }
    );
  }

  const mouseMoveProperty = (mouseConstraint.mouse as any).mousemove;
  if (mouseMoveProperty) {
    mouseConstraint.mouse.element.removeEventListener(
      "touchmove",
      mouseMoveProperty
    );
    mouseConstraint.mouse.element.addEventListener("touchmove", (event) => {
      if (mouseConstraint.body) {
        mouseMoveProperty(event);
      }
    });
  }
  let press: { x: number; y: number; time: number; body: Matter.Body | null } | null = null;

  const linkBodyAt = (pos: Vector) => {
    const hits = Matter.Query.point(Composite.allBodies(engine.world), pos);
    for (let i = 0; i < hits.length; i++) {
    if ((hits[i] as any).url) return hits[i];
  }
  return null;
  };

  Events.on(mouseConstraint, "mousedown", (event: any) => {
    const pos = event.mouse.position;
    press = { x: pos.x, y: pos.y, time: performance.now(), body: linkBodyAt(pos) };
  });

  Events.on(mouseConstraint, "mouseup", (event: any) => {
    if (!press) return;
    const pos = event.mouse.position;
    const dx = pos.x - press.x, dy = pos.y - press.y;
    const moved = Math.sqrt(dx * dx + dy * dy);
    const held = performance.now() - press.time;
    const body: any = press.body;
    press = null;
    // a quick tap that barely moved = a click; anything else was a drag
    if (body && moved < 6 && held < 300 && linkBodyAt(pos) === body) {
    window.location.href = body.url;
    }
  });
  
  // Always let go of a dragged button, wherever the pointer is released
  const releaseDrag = () => {
    (mouseConstraint.mouse as any).button = -1;
  };
  window.addEventListener("mouseup", releaseDrag);
  window.addEventListener("touchend", releaseDrag, { passive: true });
  window.addEventListener("touchcancel", releaseDrag, { passive: true });
  window.addEventListener("blur", releaseDrag);
  render.canvas.addEventListener("mouseleave", releaseDrag);

  // Turn gravity on once at least half the footer is on screen.
  // Checked straight away, on scroll, and when the page comes back via the Back button.
  const footerEl = document.getElementById(containerId) as HTMLElement;
  const checkGravity = () => {
    const r = footerEl.getBoundingClientRect();
    const visible = Math.min(r.bottom, window.innerHeight) - Math.max(r.top, 0);
    if (visible >= Math.min(r.height, window.innerHeight) * 0.5) {
      engine.world.gravity.y = 1;
    }
  };
  window.addEventListener("scroll", checkGravity, { passive: true });
  window.addEventListener("pageshow", checkGravity);
  checkGravity();

  // Let go of a button as soon as the pointer moves onto the Mellenger letters,
  // so it can't be forced into them
  Events.on(engine, "beforeUpdate", () => {
    if (!mouseConstraint.body) return;
    const overLetters = Matter.Query.point([logoOutline], mouseConstraint.mouse.position).length > 0;
    if (overLetters) {
      (mouseConstraint.mouse as any).button = -1;
    }
  });

  // While a button is held, stop it rotating so it can't pivot on a corner
  let heldBody: Matter.Body | null = null;
  let heldInertia = 0;
  Events.on(mouseConstraint, "startdrag", (event: any) => {
    heldBody = event.body;
    if (!heldBody) return;
    heldInertia = heldBody.inertia;
    Body.setAngularVelocity(heldBody, 0);
    Body.setInertia(heldBody, Infinity);
  });
  Events.on(mouseConstraint, "enddrag", () => {
    if (heldBody) Body.setInertia(heldBody, heldInertia);
    heldBody = null;
  });

  const canvas = document.querySelector("#footer-wrap canvas");
  const handleClick = (event: MouseEvent | TouchEvent) => {
    let mousePosition = { x: 0, y: 0 };

    if (canvas) {
      if (event instanceof MouseEvent) {
        const mouseEvent = event as MouseEvent;
        const rect = canvas.getBoundingClientRect();
        mousePosition = {
          x: mouseEvent.clientX - rect.left,
          y: mouseEvent.clientY - rect.top,
        };
      } else if (event instanceof TouchEvent) {
        const touchEvent = event as TouchEvent;
        const rect = canvas.getBoundingClientRect();
        const touch = touchEvent.changedTouches[0];
        mousePosition = {
          x: touch.clientX - rect.left,
          y: touch.clientY - rect.top,
        };
      }
    }
    const tappedOctoboi = Matter.Query.point([initialBox], mousePosition).length > 0;

    if (tappedOctoboi && currentStaffIndex <= staff.length) {
      generateStaffBox(initialBox.position.x, initialBox.position.y);
    }
  };

  canvas?.addEventListener("dblclick", (event) =>
    handleClick(event as MouseEvent)
  );

  // Phones: only a quick, still tap on Octoboi adds a photo, not the end of a drag
  let tapStart: { x: number; y: number; time: number } | null = null;

  canvas?.addEventListener(
    "touchstart",
    (event) => {
      const e = event as TouchEvent;
      const t = e.touches[0];
      tapStart = e.touches.length === 1 ? { x: t.clientX, y: t.clientY, time: performance.now() } : null;
    },
    { passive: true }
  );

  canvas?.addEventListener(
    "touchend",
    (event) => {
      const e = event as TouchEvent;
      if (!tapStart) return;
      const t = e.changedTouches[0];
      const tdx = t.clientX - tapStart.x, tdy = t.clientY - tapStart.y;
      const moved = Math.sqrt(tdx * tdx + tdy * tdy);
      const held = performance.now() - tapStart.time;
      tapStart = null;
      if (moved < 10 && held < 300) {
        handleClick(e);
      }
    },
    { passive: true }
  );

  // run the renderer
  Render.run(render);

  // create runner
  const runner = Runner.create();

  // run the engine
  Runner.run(runner, engine);

  handleCanvasResize(render, engine, containerId, MellengerFooterAnimation);
}
