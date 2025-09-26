require('dotenv').config();
const nodemailer = require('nodemailer');


const sendEmail = async (to , subject , text) => {
     try{
          const transporter = nodemailer.createTransport({
               service:"gmail",
               auth:{
                    user:process.env.EMAIL_USER,
                    pass:process.env.EMAIL_PASS
               }
          });
          const mailTemplate = {
               from:`Ora App < ${process.env.EMAIL_USER}/>`,
               to,
               subject,
               text
          };
          await transporter.sendMail(mailTemplate);
          console.log(`email will send to ${to}`)

     }catch(err){
          console.log('error while sending email' , err);
     }
}

module.exports = sendEmail