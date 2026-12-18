

import { Content } from "pdfmake/interfaces";

const logoCap: string = 'src/assets/cap-logo.jpg'; // Replace with actual base64 string --- src/assets/cap-logo.jpg
const logoLab: string = 'src/assets/Lablogo.png'; // Replace with actual base64 string

export const headerResulSection = (): Content => {
    return {
        columns: [
            /*
            {
                width: 50,
                image: logoCap,
                fit: [100, 100],
                marginTop: 20,
                marginLeft: 50,

            },*/
            {
                width: '*',
                marginTop: 35,
                stack: [
                    { text: 'www.laboratorioprueba.com.com', alignment: 'center', fontSize: 8, font: 'Roboto' },
                    { text: 'servicioalcliente@laboratorioprueba.com', alignment: 'center', fontSize: 8, font: 'Roboto' },
                    { text: 'Tel: (809) 221-2525 (809) 333-5545', alignment: 'center', fontSize: 8, font: 'Roboto' },
                    { text: 'RNC: 999999999', alignment: 'center', fontSize: 8, font: 'Roboto' },
                ]
            },

            /*
            {
                width:50,
                image: logoLab,
                fit: [50, 50],
                marginTop: 20,
                marginRight: 200,
            }*/

        ],


    }
}













