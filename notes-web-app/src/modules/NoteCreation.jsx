import '../styles/NoteCreation.css'
import {useEffect, useLayoutEffect, useRef, useState} from "react";
import { TiTick } from "react-icons/ti";
import { ImCross } from "react-icons/im";
import {folderIcon} from '../Utils/UsefulIcons.jsx'


function NoteCreation ({setRoute, currentFolder, currenNote, setDirectoryPath}) {

    const [contentValue, setContentValue] = useState('');
    const textareaRefContent = useRef(null);
    const [titleValue, setTitleValue] = useState('');
    const textareaRefTitle = useRef(null);
    const routerOption = (currenNote.title !== '') ? 2 : 1

    useLayoutEffect(() => {
        setTitleValue(currenNote.title)
        setContentValue(currenNote.content)
    }, [])

    useEffect(() => {
        setTitleValue(currenNote.title)
        setContentValue(currenNote.content)
    }, [currenNote]);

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

    const router = (option) => {
        switch (option) {
            case 1 :
                setTitleValue('')
                setContentValue('')
                setDirectoryPath([
                    folderIcon,
                    currentFolder.name
                ])
                setRoute({route:'folder'});
                break;

                case 2 :
                    setTitleValue('')
                    setContentValue('')
                    setRoute({route:'note'})
                    break;
        }

    }

    const createNote = () => {
        if( titleValue.trim() !== '' /*&& contentValue.trim() !== '' */){
            currentFolder.notes.push(
                {
                    id: Number(`${currentFolder.id}`+ "." + `${currentFolder.notes.length}`),
                    title: titleValue,
                    content: contentValue,
                    pinned: false,
                    parentFolderID: currentFolder.id,
                    parentFolderName: currentFolder.name,
                    dateCreated: new Date(),
                    lastModified: new Date()
                });
            router(1)
        } else {
            alert("Notes must have a Title");
        }
    }

    const modifyNote = () => {
        if( titleValue.trim() !== ''){
            currenNote.title = titleValue
            currenNote.content = contentValue
            currenNote.lastModified = new Date()
            router(2)
        } else {
            alert("Notes must have a Title")
        }
    }


    return (
        <section className="Note-creation-body">
            <div className="Note-creation-holder">
                <section className="Note-creation-tags"></section>
                <section className="Note-creation-title">
                    <textarea className="Note-creation-input"
                              ref={textareaRefTitle}
                              value={titleValue}
                              onChange={handleTitleChange}
                              maxLength={250}
                              placeholder="Type here..."
                    />
                </section>
                <span className="Note-creation-dates">{(currenNote.title !== '') ? "Modifying Note" : "Creating Note" } </span>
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
            <div className="Note-creation-creation-fixed-button" onClick={(currenNote.title !== '') ? modifyNote : createNote}>
                <TiTick className="tick-icon" size={50} title={(currenNote.title !== '') ? "modify" : "create" } ></TiTick>
            </div>
            <div className="Note-creation-cancellation-fixed-button" onClick={() => router(routerOption)}>
                <ImCross className="cross-icon" size={30} title="Cancel" ></ImCross>
            </div>
        </section>
    )


}

export default NoteCreation
