// --------------------------------
// contents of page stats
// --------------------------------

const projects = document.getElementById("projects-container");


projects.append(

    createProject(
        "Deployment Management Repository",
        `
        Tracking of Docker Compose and Kubernetes manifests
        `,
        [
            {
                text: "GitHub",
                url: "https://github.com/sergezaugg/10_flunet_deployment",
                external: true
            },
        ],
        "../pics/multiapp-schema-2.png"
    ),



    createProject(
        "Preproc Package",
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
        "../pics/Python-logo-2.png"
    ),

    createProject(
        "Data Service",
        `
        Docker container (using Preproc Package) to periodically download and prepare data.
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
        "../pics/Docker-logo-2.png"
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
        "../pics/screenshot_glo_inf_monitor.png"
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
        "../pics/screenshot_glo_inf_expl.png"
    ),


);


