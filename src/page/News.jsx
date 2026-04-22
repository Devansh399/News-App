import React, { useEffect } from 'react'
import Wrapper from '../Components/Wrapper'


import { useNewsContext } from '../Context/NewsContext';
import Loader from '../Components/Loader';


const News = ({ className }) => {




  const { news, setNews, fetchNews,loading} = useNewsContext();
  console.log(news)






  // load data on initial render means phli baar jb load horha hai tb ye data fetch kr rha hai.
  useEffect(() => {

    (async () => {
      const data = await fetchNews()
      setNews(data.articles)
    })()//imedetially invoked function

  }, [])

   
  if(loading) return <Loader className={'w-fit m-auto py-24 mb-32 '} />


  return (
    <Wrapper>

      <div className={`grid grid-cols-4 gap-6 ${className}`}>

        {news.map((newsDetails, index) => {

          if(!newsDetails.urlToImage){
            return null   // agr news me image nhi hai to return null krde rhe hai and us image ko nhi le rhe hai
          }

          return (
            <NewsCard key={index} details={newsDetails} />
          )
        })}

      </div>
    </Wrapper>
  )
}



const NewsCard = ({ details }) => {
  console.log(details)
  return (

    <div className="card bg-base-200  shadow-sm">
      <figure>
        <img 
          className='w-full aspect-video object-cover'
          src={details?.urlToImage}
          alt="Shoes" />
      </figure>
      <div className="card-body">
        <h2 className="card-title line-clamp-2">{details?.title}</h2>
        <p className='line-clamp-3'>{details?.description}</p>
        <div className="card-actions justify-end">
          <button onClick={()=>{window.open(details.url)}} className="badge-outline btn  mt-4">Read More</button>
        </div>
      </div>
    </div>

  )
}

export default News