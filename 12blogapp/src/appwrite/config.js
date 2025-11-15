import conf from '../conf/conf'
import { Client, ID ,Storage, Query, Databases } from "appwrite";

export class Service {
    client = new Client();
    databases;
    bucket;
    constructor(){
        this.client.setEndpoint(conf.appwriteurl).setProject(conf.appwriteprojectid);
        this.databases = new Databases(this.client)
        this.bucket = new Storage(this.client)
    }

    async getPost(slug){
        try {
            return await this.databases.getDocument(conf.appwritedatabaseid,conf.appwritecollectionid, slug)
        } 
        catch (error) {
            console.log("Appwrite Service :: getPost() :: ",error);
            return false;
        }
    }

    async getposts(queries = [Query.equal("status","active")]){

        try {

            return await this.databases.listDocuments(conf.appwritedatabaseid,conf.appwritecollectionid,queries)
            
        } catch (error) {
            console.log("Appwrite Service :: getPosts() :: ",error);
            return false;
        }

    }

    async createpost({title,content,featuredImage,slug,status,userId}){
        try {

            return await this.databases.createDocument(conf.appwritedatabaseid,conf.appwritecollectionid,slug,
                {
                    title, content,featuredImage,status,userId
                }
            )
            
        } catch (error) {
            console.log("Appwrite Service :: createPost() :: ",error);
            return false;
        }
    }

    async updatepost(slug,{title,content,featuredImage,status}){
        try {
            return await this.databases.updateDocument(conf.appwritedatabaseid,conf.appwritecollectionid,conf.appwritecollectionid,slug,
                {
                    title, content,featuredImage,status
                }
            )
        } 
        catch (error) {
            console.log("Appwrite Service :: updatePost() :: ",error);
            return false;
        }
    }

    async deletepost(slug)
    {
        try {
            await this.databases.deleteDocument(conf.appwritedatabaseid,conf.appwritecollectionid,conf.appwritecollectionid,slug)
            return true;
        } catch (error) {
            console.log("Appwrite Service :: deletePost() :: ",error);
            return false;
        }
    }

    // Storage services

    async uploadfile(file){
        try {
            await this.bucket.createFile(conf.appwritebucketid,ID.unique(),file);
        } catch (error) {
            console.log("Appwrite Service :: uploadFile() :: ",error);
            return false;
        }
    }

    async deletefile(id){
        try {
            await this.bucket.deleteFile(conf.appwritebucketid,id);
        } catch (error) {
            console.log("Appwrite Service :: deleteFile() :: ",error);
            return false;
        }
    }

    async previewfile(fileId){
        try {
            return await this.bucket.getFilePreview(conf.appwritebucketid,fileId).href;
        } catch (error) {
            console.log("Appwrite Service :: deleteFile() :: ",error);
            return false;
        }
    }

}

const service = new Service();
export default service;

