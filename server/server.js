import app from './src/app/app.js';
import config from './src/config/config.js'
import connectDB from './src/config/db.js';
const startServer=async()=>
{
    try
    {
        await connectDB();
     app.listen(config.PORT, () => {
      console.log(`Server running at ${config.PORT}`);
    });
}
    catch(error)
    {
        console.error(error);
        process.exit(1);
    }
};
startServer();