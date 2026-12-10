// --------------------------------
// contents of page epi
// --------------------------------

const projects = document.getElementById("projects-container");
const endoflife = document.getElementById("endoflife-container");


projects.append(

    createProject(
        "Global Influenza Explorer",
        `
        Exploration and detailed analyses of global Influenza detections.
        `,
        [
            {
                text: "Live Streamlit App",
                url: "https://flunet-explorer.streamlit.app/",
                external: true
            },
            {
                text: "GitHub",
                url: "https://github.com/sergezaugg/10_flunet_dashboard",
                external: true
            }
        ],
        "../pics/screenshot_glo_inf_expl.png"
    ),

    createProject(
        "Global Influenza Monitor",
        `
        Quick visualization one-page-app of global Influenza detections.
        `,
        [
            {
                text: "Live Streamlit App",
                url: "https://flunet-monitor.streamlit.app/",
                external: true
            },
            {
                text: "GitHub",
                url: "https://github.com/sergezaugg/10_flunet_minidash",
                external: true
            }
        ],
        "../pics/screenshot_glo_inf_monitor.png"
    ),

    createProject(
        "Swiss Influenza Monitor",
        `
        Explore Swiss Influenza detections using data from FOPH.
        `,
        [
            {
                text: "Live Streamlit App",
                url: "https://ch-flu-explorer.streamlit.app/",
                external: true
            },
            {
                text: "GitHub",
                url: "https://github.com/sergezaugg/infectious_desease_mon",
                external: true
            }
        ],
        "../pics/screenshot_sw_infl_mon.png"
    ),

    createProject(
        "Swiss Infectious Disease Explorer (Altair - Dark/Light)",
        `
        Explore detections of multiple disease using data from FOPH.
        `,
        [
            {
                text: "Live Streamlit App",
                url: "https://swiss-inf-dis-explorer.streamlit.app/",
                external: true
            },
            {
                text: "GitHub",
                url: "https://github.com/sergezaugg/13_inf_dis_ch_alt",
                external: true
            }
        ],
        "../pics/screenshot_swi_epi_alt.png"
    ),

);


endoflife.append(

    createProject(
        "Swiss Infectious Disease Explorer (Old Version - End of Life) ",
        `
        Explore detections of multiple disease using data from FOPH.
        `,
        [
            {
                text: "GitHub",
                url: "https://github.com/sergezaugg/12_infectious_desease_ch/",
                external: true
            }
        ],
        "../pics/screenshot_swi_epi.png"
    ),

);

