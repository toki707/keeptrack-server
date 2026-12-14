// 15:05 - :33
import swaggerAutogen from "swagger-autogen";

const doc = {
    info: {
        title: "Keeptrack API documentation"
    },
    host: "localhost:3000",
    definitions: {
        Circuit: {
            name: "Monza",
            description: "Autodrom di Monza",
            tags: ["circuit", "original", "Italy"],
            country: "Italie",
            city: "Monza (MI)",
            lengthKm: "7.004 km",
            pitboxes: "26",
            run: "horaire",
            yearCreation: 1922,
            highestPoint: "170m",
            lowestPoint: "155m",
            preview: "assets/images/tracks/previews/monza.png",
            outline: "assets/images/tracks/outlines/monza.png",
            location: "it",
            isFav: true,
        },
        User: {
            name: "banksobrayant8",
            performances: [
                {
                    circuit: {
                        name: "Monza",
                        localtion: "it",
                        country: "Italie",
                        city: "Monza (DI)",
                        preview: "assets/images/tracks/previews/monza.png",
                        outline: "assets/images/tracks/outlines/monza.png"
                    },
                    voitures: [
                        {
                            name: "voiture",
                            preview: "assets/images/cars/previews/ks_mclaren_p1.jpg",
                            brand: "Mclaren"
                        },
                        [
                            "1:31.245",
                            "1:32.055",
                            "1:31.789",
                            "1:31.583"
                        ]
                    ]
                },
            ],
            objectifs: [
                {
                    cricuit: {
                        name: "Spa"
                    },
                    voiture: {
                        name: "Ferrari F2004",
                        preview: "assets/images/cars/previews/ks_ferrari_f2004.jpg",
                    },
                    tempsCible: "1:41.000",
                    tempsDepart: "1:41.987"
                }
            ],
            banner: "assets/images/user/banner/toki-banner.jpg",
            pfp: "assets/images/user/pfp/toki-pfp.jpg",
            at: "jordan"
        },
        Voiture: {
            name: "Mclaren P1",
            brand: "Mclaren",
            descrption: "The astonishing new McLaren P1™ has a clear goal - to be the best driver's car in the world on road and track. To achieve this objective, McLaren is using all of its 50 years of racing experience and success, especially in the fields of aerodynamics and lightweight carbon fibre technology.The result is a car that has an unprecedented amount of downforce for a road vehicle. Similar levels to a GT3 racing car and yet with even greater ground effect. This downforce not only boosts cornering and braking performance. It also helps balance, stability and driveability at all speeds.</br></br> The best driver's car in the world must also have exceptional straight-line performance and instant throttle response. To deliver this, the McLaren P1™ uses an innovative IPAS petrol-electric powertrain comprising a substantially revised 3.8-litre twin-turbo V8 petrol engine, coupled to a single electric motor, collectively known as M838TQ. Combined power output is 916 PS. As important as absolute power is the electric motor's ability to provide instant torque, making the powertrain superbly responsive.</br></br> Top speed is electronically limited to 350 km/h, with the 0-100 km/h standing start acceleration taking less than three seconds. The McLaren P1™ will power from rest to 200 km/h in less than seven seconds, and on to 300 km/h in less than 17 seconds - a full five seconds quicker than the McLaren F1.",
            tags: ["#Hypercars", "rwd", "street", "semiautomatic", "great britain"],
            classCar: "street",
            specs: {
                bhp: "903bhp",
                torque: "900Nm",
                weight: "1450kg",
                topSpeed: "350km/h",
                acceleration: "2.8s 0-100",
                pwratio: "1.60kg/hp",
                range: 135
            },
            preview: "assets/images/cars/previews/ks_mclaren_p1.jpg",
            overview: "assets/images/cars/overviews/ks_mclaren_p1.jpg",
            isFav: true
        }
    },

}

const outputFile = "./swagger-output.json"

const routes = ["./src/index.js"]

swaggerAutogen(outputFile, routes, doc)