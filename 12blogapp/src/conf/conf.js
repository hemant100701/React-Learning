const conf = {
    appwriteurl : String(process.env.REACT_APP_APPWRITE_URL),
    appwritedatabaseid : String(process.env.REACT_APP_APPWRITE_DATABASE_ID),
    appwritecollectionid : String(process.env.REACT_APP_APPWRITE_COLLECTION_ID),
    appwritebucketid : String(process.env.REACT_APP_APPWRITE_BUCKET_ID),
    appwriteprojectid : String(process.env.REACT_APP_APPWRITE_PROJECT_ID)
};

export default conf;