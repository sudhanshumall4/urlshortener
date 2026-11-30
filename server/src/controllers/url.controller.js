import urlModel from '../models/url.models.js'
import generateShortCode from '../utils/generateShortCode.js';
import config from '../config/config.js'
export const shortenUrlController =async(req,res)=>
{
    try{
    const {originalUrl}=req.body??{};
    if(!originalUrl)
    {
  return res.status(400).json({
    success:false,
    message:"Original Url is required"
});
    }
    //shorCode is created
    const shortCode=generateShortCode();
    //save changes to mongoDb
    const newUrl=await urlModel.create({
        originalUrl,
        shortCode
    });
    //shorturl is created
    const shortUrl = `${config.BASE_URL}/${shortCode}`;
  //sending response
    return res.status(201).json({
        success:true,
        message:"Url shortened successfully",
        data:{
            id:newUrl._id,
            originalUrl:newUrl.originalUrl,
            shortCode:newUrl.shortCode,
            shortUrl,
            clicks:newUrl.clicks
        }
    });
}
    catch(error)
    {
        console.error("URL shortening error:", error);
        return res.status(500).json({
            success:false,
            message:"Internal server error"
        });
    }
};
export const redirectUrlController=async(req,res)=>
{
    try
    {
        const{shortCode}=req.params
        const check = await urlModel.findOneAndUpdate(
    { shortCode },
    { $inc: { clicks: 1 } },
    { returnDocument: 'after' }
);
        if(!check)
        {
            return res.status(404).json({
                success:false,
                message:"Document don't exist"
            });
        }
        return res.redirect(302,check.originalUrl);
    }
    catch (error) {
        console.error("Redirection error:", error);

        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};
export const urlanalytics=async(req,res)=>
{
    try{
        const{shortCode}=req.params;
        const checks=await urlModel.findOne({shortCode});
         if (!checks) {
            return res.status(404).json({
                success: false,
                message: "Document does not exist"
            });
        }
const shortUrl = `${config.BASE_URL}/${checks.shortCode}`;
return res.status(200).json({
            success: true,
            message: "Analytics fetched successfully",
            data: {
                originalUrl: checks.originalUrl,
                shortCode: checks.shortCode,
                shortUrl,
                clicks: checks.clicks,
                createdAt: checks.createdAt
            }
        });
} catch(error) {
        console.error("Analytics error:", error);

        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
}
