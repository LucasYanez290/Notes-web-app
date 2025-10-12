import '../styles/NoteCreation.css'
import {useEffect, useRef, useState} from "react";


function NoteCreation () {

    const [contentValue, setContentValue] = useState('');
    const textareaRefContent = useRef(null);
    const [titleValue, setTitleValue] = useState('');
    const textareaRefTitle = useRef(null);

    useEffect(() => {
        if (textareaRefContent.current) {
            textareaRefContent.current.style.height = 'auto';
            textareaRefContent.current.style.height = textareaRefContent.current.scrollHeight + 'px';
        }
    }, [contentValue]);

    useEffect(() => {
        if (textareaRefTitle.current) {
            textareaRefTitle.current.style.height = 'auto';
            textareaRefTitle.current.style.height = textareaRefTitle.current.scrollHeight + 'px';
        }
    }, [titleValue]);


    const handleContentChange = (event) => {
        setContentValue(event.target.value);
    };

    const handleTitleChange = (event) => {
        setTitleValue(event.target.value);
    }


    return (
        <section className="Note-creation-body">
            <div className="Note-creation-holder">
                <section>tags</section>
                <section className="Note-creation-title">
                    <textarea className="Note-creation-input"
                              ref={textareaRefTitle}
                              value={titleValue}
                              onChange={handleTitleChange}
                              maxLength={250}
                              placeholder="Type here..."
                    />
                </section>
                <span className="Note-creation-dates">Creating &nbsp;&nbsp;&bull;&nbsp;&nbsp; Last modified Now</span>
                <div className="Divider"></div>
                <section className="Note-creation-content">
                    <textarea className="Note-creation-input"
                        ref={textareaRefContent}
                        value={contentValue}
                        onChange={handleContentChange}
                              maxLength={5000}
                        placeholder="Type here..."
                    />
                </section>
            </div>
        </section>
    )


}

export default NoteCreation
