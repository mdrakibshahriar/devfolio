import type { Project } from "../types";

export const projects: Project[] = [
  {
    title: "Bongo Cart",
    slug: "bongo-cart",
    description:
      "A mobile e-commerce experience for browsing and ordering products.",
    longDescription:
      "Bongo Cart is an in-development mobile storefront that explores product discovery, shopping-cart state, and a polished Flutter purchasing experience. It is being shaped as a reusable foundation for small and medium online stores.",
    problem: "Small businesses need an approachable, mobile-first storefront.",
    solution:
      "Designed an in-development shopping flow with product discovery, cart state, and clear mobile interactions.",
    image: "/images/projects/bongo-cart/app_logo.jpg",
    screenshots: [
      {
        src: "/images/projects/bongo-cart.webp",
        alt: "Bongo Cart project overview",
      },
      {
        src: "/images/projects/bongo-cart-screen-1.webp",
        alt: "Bongo Cart product browsing preview",
      },
      {
        src: "/images/projects/bongo-cart-screen-2.webp",
        alt: "Bongo Cart shopping interface preview",
      },
    ],
    tech: ["Flutter", "Node.js", "Express.js", "REST APIs", "SSLCOMMERZ"],
    frontend: ["Flutter", "Dart", "BloC"],
    backend: ["Node.js", "Express.js", "JWT", "MongoDB"],
    githubUrlFrontend: "https://github.com/mdrakibshahriar/BongoCart",
    githubUrlBackend: "https://github.com/mdrakibshahriar/BongoCart_Backend",
    status: "In development",
  },
  {
    title: "E-commerce-Basic-client-app",
    slug: "e-commerce-Basic-client-app",
    description: "Small businesses need a simple mobile storefront.",
    longDescription:
      "Problem: small businesses need a simple mobile storefront. Solution: an in-development Flutter shopping app for product discovery, cart management, and Node.js-backed data.",
    problem:
      "Users need a fast and dependable way to exchange messages across devices.",
    solution:
      "Built a Flutter interface with Firebase Realtime Database for live synchronization and simple authentication flows.",
    image: "/images/projects/e-commerce-basic/homepage.png",
    screenshots: [
      {
        src: "/images/projects/e-commerce-basic/homepage.png",
        alt: "Homepage overview",
      },
      {
        src: "/images/projects/e-commerce-basic/cart.png",
        alt: "cart overview",
      },
      {
        src: "/images/projects/e-commerce-basic/orders-cl.png",
        alt: "orders overview",
      },
      {
        src: "/images/projects/e-commerce-basic/checkout.png",
        alt: "checkout overview",
      },
    ],
    tech: ["Flutter", "Dart", "Firebase Realtime DB"],
    frontend: ["Flutter", "Dart", "GetX", "Provider", "Hive"],
    backend: ["Firebase Realtime Database", "Firebase Authentication"],
    githubUrlFrontend:
      "https://github.com/mdrakibshahriar/E-commerce-Basic-client-app-",
    status: "Completed",
  },

  {
    title: "E-commerce-Basic-admin-app",
    slug: "e-commerce-Basic-admin-app",
    description: "Admin dashboard with overview metrics",
    longDescription:
      "An e-commerce admin dashboard with overview metrics and navigation for orders, products, promotions, banners, categories, and coupons.",
    problem:
      "Frontend applications need consistent, maintainable API endpoints.",
    solution:
      "Created an Express-based REST backend with structured routes and testing-oriented configuration.",
    image: "/images/projects/e-commerce-basic/admin-dashboard.png",
    screenshots: [
      {
        src: "/images/projects/e-commerce-basic/admin-dashboard.png",
        alt: "Admin dashboard",
      },
      {
        src: "/images/projects/e-commerce-basic/orders-ad.png",
        alt: "Orders dashboard",
      },
      {
        src: "/images/projects/e-commerce-basic/products.png",
        alt: "Products dashboard",
      },
    ],
    tech: ["Flutter", "Dart", "Firebase Realtime DB"],
    frontend: ["Flutter", "Dart", "GetX", "Provider", "Hive"],
    backend: ["Firebase Realtime Database", "Firebase Authentication"],
    githubUrlFrontend:
      "https://github.com/mdrakibshahriar/E-commerce-Basic-admin-app-",
    status: "Completed",
  },
];
