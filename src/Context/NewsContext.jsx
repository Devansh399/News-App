import React from "react";
import { useState } from "react";
import { createContext, useContext } from "react";
import api from "../config/axios";




//Create context
//Provide context
//Use context



//create
const NewsContext = createContext();



//provide
const NewsContextProvider = ({ children }) => {


    const [news, setNews] = useState([]);
    const [loading, setloading] = useState(false);




    const fetchNews = async (url="/everything?q=india") => {

        setloading(true)

        try {
            const response = await api.get(`${url}&apiKey=${import.meta.env.VITE_API_KEY}`)
             setloading(false)
            return response.data
        } catch (error) {
           console.log(error)
            setloading(false)
        }


       
          
    }

    const value = {
        news,
        setNews,
        fetchNews,
        loading 
    }


    return (
        <NewsContext.Provider value={value}>
            {children}
        </NewsContext.Provider>
    )
}


//use
const useNewsContext = () => {
    return (
        useContext(NewsContext)
    )
}

export { NewsContextProvider, useNewsContext }