//importa a biblioteca
import swaggerJSDoc from "swagger-jsdoc";

const options = {

    definition: {
        
        // Define a versão da especiicação OPENAPI usada pelo swagger
        // OPENAPI é o padrão usado para documentar APIs
        openapi: "3.0.0",

        info:{
            //Titulo da API que vai aparecer no SWAGGER
            title: "API em NODEJS com express",
            // Versão da API
            version: "1.0.0",
            //Pequena descrição
            describe: "Documentação de API com SWAGGER"
        },

        server:[
            {
                //URL base da API
                url: "http://localhost:5000"
            }
        ]

    },

    // APIs define em quais arquivos o SWAGER deve procurar
    // Os comentários com @swagger
    apis: ["./server.js", "./routes/usuarios.js"]
};

// Aqui o swagger-jsdoc lê as configurações do objeto "options"
// E gera a documentaçãp da API em formato JSON
const swaggerSpec = swaggerJSDoc(options);

// Exporta a documentação pronta
// Para que ela possa ser usada em outro arquivo, como no "server.js"
export default swaggerSpec