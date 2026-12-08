import { MetadataRoute } from "next";

const base = "https://www.automatizatuempresa.com";

// `lastModified` se mantiene a mano: Vercel no expone la fecha de cambio por
// fichero en tiempo de ejecucion, y poner `new Date()` marcaria las 17 URLs
// como modificadas en cada despliegue, que es mentir en la direccion contraria.
// Al tocar una pagina, actualiza aqui su fecha. Para comprobar si alguna se ha
// quedado atras:  git log -1 --format=%ad --date=short -- src/app/<ruta>/page.tsx

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: base,                                                     lastModified: "2026-12-03", changeFrequency: "weekly",  priority: 1    },
    { url: `${base}/automatizacion-empresas-con-ia`,                 lastModified: "2026-12-03", changeFrequency: "monthly", priority: 0.9  },
    { url: `${base}/calculadora-automatizacion`,                     lastModified: "2026-10-26", changeFrequency: "monthly", priority: 0.9  },
    { url: `${base}/servicios`,                                      lastModified: "2026-12-03", changeFrequency: "monthly", priority: 0.9  },
    { url: `${base}/servicios/formacion-ia-empresas`,                lastModified: "2026-10-01", changeFrequency: "monthly", priority: 0.9  },
    { url: `${base}/servicios/agentes-de-voz`,                       lastModified: "2026-12-03", changeFrequency: "monthly", priority: 0.85 },
    { url: `${base}/servicios/crm-inteligente`,                      lastModified: "2026-12-08", changeFrequency: "monthly", priority: 0.85 },
    { url: `${base}/servicios/automatizacion-de-procesos`,           lastModified: "2026-09-21", changeFrequency: "monthly", priority: 0.85 },
    { url: `${base}/sectores`,                                       lastModified: "2026-12-03", changeFrequency: "monthly", priority: 0.85 },
    { url: `${base}/sectores/administracion-de-fincas`,              lastModified: "2026-12-03", changeFrequency: "monthly", priority: 0.8  },
    { url: `${base}/sectores/inmobiliarias`,                         lastModified: "2026-10-07", changeFrequency: "monthly", priority: 0.8  },
    { url: `${base}/sectores/bufetes-abogados`,                      lastModified: "2026-12-08", changeFrequency: "monthly", priority: 0.8  },
    { url: `${base}/automatizar-despacho-de-abogados`,               lastModified: "2026-12-08", changeFrequency: "monthly", priority: 0.7  },
    { url: `${base}/sectores/empresas-mantenimiento`,                lastModified: "2026-10-07", changeFrequency: "monthly", priority: 0.8  },
    { url: `${base}/sectores/clinicas-centros-salud`,                lastModified: "2026-10-07", changeFrequency: "monthly", priority: 0.8  },
    { url: `${base}/casos`,                                          lastModified: "2026-12-03", changeFrequency: "monthly", priority: 0.8  },
    { url: `${base}/contacto`,                                       lastModified: "2026-11-25", changeFrequency: "monthly", priority: 0.7  },
    { url: `${base}/agencia-automatizacion-asturias`,                lastModified: "2026-12-08", changeFrequency: "monthly", priority: 0.9  },
    { url: `${base}/nosotros`,                                       lastModified: "2026-12-08", changeFrequency: "monthly", priority: 0.9  },
  ];
}
