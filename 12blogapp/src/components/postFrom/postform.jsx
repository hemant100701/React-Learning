import React, { useCallback,useEffect } from 'react'
import { useForm } from 'react-hook-form'
import {useNavigate} from 'react-router-dom'
import { useSelector } from 'react-redux'
import Input from '../input'
import RTE from '../RTE'
import Appwriteservices from '../../appwrite/config'
import Select from '../select'
import Button from '../Button'

const postform = ({post}) => {
    const {register, handleSubmit, watch, setValue, control, getValues} = useForm({
        defaultValues : {
            title: post?.title ||  "",
            slug: post?.slug || "",
            content: post?.content || "",
            status: post?.status || 'active'
        }
    })

    const navigate = useNavigate();
    const userdata = useSelector((state)=>{state.auth.userdata});

    const submit = async (data)=>{
        if (post) {
            const file = data.image[0] ? await Appwriteservices.uploadfile(data.image[0]) : null

            if (file) {
                Appwriteservices.deletefile(post.featuredImage)
            }
            const dbPost = await Appwriteservices.updatepost(post.$id, {
                ...data,
                featuredImage: file ? file.$id : undefined 
            })
            if (dbPost) {
                navigate(`/post/${dbPost.$id}`)
            }
        } else {
            const file = await Appwriteservices.uploadfile(data.image[0])
            if (file) {
                const fileId = file.$id
                data.featuredImage = fileId
                const dbPost = await Appwriteservices.createpost({...data, userId: userdata.$id})

                if (dbPost) {
                    navigate(`/post/${dbPost.$id}`)
                }
            }
        }
    }

    const slugTransform = useCallback((value)=>{
        if(value && typeof value === "string")
        {
            return value.trim().toLowerCase().replace( /[^a-zA-Z\d\s]+/g, '-').replace(/\s/g, "-"); //.trim() Removes whitespace from the start and end of the string.
            //“match one or more characters that are NOT letters (a–z, A–Z), digits (\d), or whitespace (\s)”.
            //So it replaces any special characters or punctuation (like @, !, #, $, etc.) with a dash
            //.replace(/\s/g, "-") This replaces all spaces (\s) in the string with hyphens (-).
        }

    },[]);

    useEffect(()=>{
        watch((value,{name})=> {
            if(name === 'title')
            {
                setValue("slug",slugTransform(value.title),{shouldValidate:true})
            }
            }) 
    },[watch,slugTransform,setValue]);


  return (
    <form onSubmit={handleSubmit(submit)}
    className="flex flex-wrap"
    >
        <div className="w-2/3 px-2">
            <Input
            label = "Title: "
            placeholde = 'Title'
            className = 'mb-4'
            {...register('title',{required:true})}
            />
            <Input
            label = "Slug: "
            placeholde = 'Slug'
            className = 'mb-4'
            {...register('slug',{required:true})}

            onChange = {(e)=>{
                setValue('slug', slugTransform(e.currentTarget.value),{shouldValidate:true})
            }}
            />

            <RTE
            label = 'content'
            name = 'content'
            control = {control}
            defaultValue={getValues('content')}
            />
        </div>
        <div
        className='1/3 px-4'
        >
            <Input
            label = 'Featured Image'
            type = 'file'
            className = 'mb-4'
            accept="image/png, image/jpg, image/jpeg"
            {...register('image',{required:!post})}
            />
            {post && (
                <div className='w-full mb-4'>
                    <img src={Appwriteservices.getFilePreview(post.featuredImage)} alt={post.title} 
                    className='rounded-lg'
                    />
                </div>
            )}
            <Select
            option = {['active','inactive']}
            label = 'Status'
            className = 'mb-4'
            {...register('status',{required:true})}
            />
            <Button 
            type = 'submit'
            bgColor={post ? "bg-green-500": undefined}
            className='w-full'
            >
                {post? 'update':'submit'}  
            </Button> 
        </div>
    </form>
)}

export default postform
