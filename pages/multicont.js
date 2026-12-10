// --------------------------------
// contents of page stats
// --------------------------------

const projects = document.getElementById("projects-container");


projects.append(

    createProject(
        "FluNet Preprocessing",
        `
        Data download and preparation functionality in a reusable Python package.
        `,
        [
            {
                text: "GitHub",
                url: "https://github.com/sergezaugg/10_flunet_preprocessing",
                external: true
            },
        ],
        "../pics/screenshot_appl_stats.png"
    ),

    createProject(
        "FluNet Data Service",
        `
        Dedicated Docker container to periodically download and prepare the data.
        `,
        [
            {
                text: "GitHub",
                url: "https://github.com/sergezaugg/10_flunet_data_service",
                external: true
            },
            {
                text: "Docker Hub",
                url: "https://hub.docker.com/r/sergezaugg/flunet-preproc",
                external: true
            },



        ],
        "../pics/screenshot_appl_stats.png"
    ),

    createProject(
        "Global Influenza Monitor",
        `
        Quick visualization one-page-app of global Influenza detections.
        `,
        [
            {
                text: "GitHub",
                url: "https://github.com/sergezaugg/10_flunet_minidash",
                external: true
            },

            {
                text: "Docker Hub",
                url: "https://hub.docker.com/r/sergezaugg/flunet-minidash",
                external: true
            },

        ],
        "../pics/screenshot_appl_stats.png"
    ),

    createProject(
        "Global Influenza Explorer",
        `
        Exploration and detailed analyses of global Influenza detections.
        `,
        [
            {
                text: "GitHub",
                url: "https://github.com/sergezaugg/10_flunet_dashboard",
                external: true
            },

            {
                text: "Docker Hub",
                url: "https://hub.docker.com/r/sergezaugg/flunet-explorer",
                external: true
            },

        ],
        "../pics/screenshot_appl_stats.png"
    ),


);


