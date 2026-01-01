import React from 'react'
import { useState } from 'react'

const CreateTweet = ({ onCreate }) => {
    const [content, setContent] = useState("");

    function submit() {
        if (!content.trim()) return;
        onCreate(content);
        setContent("");
    }
    return (
        <>
            <div className='border p-4 rounded-lg mb-4'>
                <textarea
                    className='w-full border p-2 rounded'
                    placeholder="What's hapening?"
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                />
                <button
                    onClick={submit}
                    className='mt-2 bg-blue-500 text-white px-4 py-1 rounded'
                >Tweet
                </button>
            </div>
        </>
    )
}

export default CreateTweet