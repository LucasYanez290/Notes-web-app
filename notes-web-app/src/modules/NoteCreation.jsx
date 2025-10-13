import '../styles/NoteCreation.css'
import {useEffect, useRef, useState} from "react";
import { TiTick } from "react-icons/ti";
import { ImCross } from "react-icons/im";


function NoteCreation ({setRoute, currentFolder}) {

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

    const router = () => {
        setRoute('folder');
    }

    const createNote = () => {
        if( titleValue.trim() !== '' && contentValue.trim() !== '' ){
            currentFolder.notes.push(
                {
                    title: titleValue,
                    content: contentValue,
                });
            setRoute('folder');
        } else {
            alert("Notes must have content");
        }
    }


    return (
        <section className="Note-creation-body">
            <div className="Note-creation-holder">
                <section> tags</section>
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
            <div className="Note-creation-creation-fixed-button" onClick={createNote}>
                <TiTick className="tick-icon" size={50} title="Create" ></TiTick>
            </div>
            <div className="Note-creation-cancellation-fixed-button" onClick={router}>
                <ImCross className="cross-icon" size={30} title="Cancel" ></ImCross>
            </div>
        </section>
    )


}

export default NoteCreation
