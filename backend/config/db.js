import mongoose from "mongoose";



export const mongooseConnect = () => {
     mongoose.connect(process.env.DB_URL).then((data) => {
     console.log(`MongoDB connected with server: ${data.connection.host}`);   
    }).catch((error) => {
          console.log(error.message)
    })
}
