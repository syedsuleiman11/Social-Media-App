import React from 'react'

const TweetCard = ({ tweet, onLike }) => {
    return (
        <>
            <div className='border p-4 rounded-lg mb-4'>
                <p className='font-semibold'>{tweet.author}</p>
                <p className='my-2'>{tweet.content}</p>
                <button
                    onClick={onLike}
                    className='text-blue-500'
                >❤️ {tweet.likes}</button>
            </div>
        </>
    )
}

export default TweetCard