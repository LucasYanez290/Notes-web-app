import '../styles/NoteOverview.css'
import { FaPencilAlt } from "react-icons/fa";

function NoteOverview({setRoute}) {

    const editNote = () => {
        setRoute('note-creation');
    }


    return (
        <section className="Note-overview-body">
            <div className="Note-overview-holder">
                <section>tags</section>
                <span className="Note-overview-title">
                    Proin eu arcu sit amet magna sodales lobortis quis ac metus.
                </span>
                <span className="Note-overview-dates">Created 2 days ago &nbsp;&nbsp;&bull;&nbsp;&nbsp; Last modified 15 hours ago</span>
                <div className="Divider"></div>
                <section className="Note-overview-content">content
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vulputate eros non nulla aliquet sollicitudin. Cras sit amet tempus odio. Ut malesuada molestie ante id dignissim. Morbi quis gravida risus. Proin finibus tellus eget nulla posuere efficitur. Nullam lectus dolor, pretium nec lectus eu, laoreet posuere tortor. Aliquam iaculis, est non sodales sollicitudin, leo dolor egestas lorem, eget luctus eros odio in sapien. Quisque malesuada, purus id pulvinar dictum, augue orci pellentesque mauris, quis dignissim purus turpis posuere neque. Nullam arcu augue, vehicula at posuere eu, scelerisque ac mauris. Morbi at mi non dolor mattis fringilla a ac metus. Integer vitae commodo sem. Phasellus at urna dapibus tortor mollis mollis. Sed vel felis tortor. Nunc accumsan leo eu lorem efficitur, mollis interdum sem auctor. Sed facilisis rhoncus ex.
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vulputate eros non nulla aliquet sollicitudin. Cras sit amet tempus odio. Ut malesuada molestie ante id dignissim. Morbi quis gravida risus. Proin finibus tellus eget nulla posuere efficitur. Nullam lectus dolor, pretium nec lectus eu, laoreet posuere tortor. Aliquam iaculis, est non sodales sollicitudin, leo dolor egestas lorem, eget luctus eros odio in sapien. Quisque malesuada, purus id pulvinar dictum, augue orci pellentesque mauris, quis dignissim purus turpis posuere neque. Nullam arcu augue, vehicula at posuere eu, scelerisque ac mauris. Morbi at mi non dolor mattis fringilla a ac metus. Integer vitae commodo sem. Phasellus at urna dapibus tortor mollis mollis. Sed vel felis tortor. Nunc accumsan leo eu lorem efficitur, mollis interdum sem auctor. Sed facilisis rhoncus ex.
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vulputate eros non nulla aliquet sollicitudin. Cras sit amet tempus odio. Ut malesuada molestie ante id dignissim. Morbi quis gravida risus. Proin finibus tellus eget nulla posuere efficitur. Nullam lectus dolor, pretium nec lectus eu, laoreet posuere tortor. Aliquam iaculis, est non sodales sollicitudin, leo dolor egestas lorem, eget luctus eros odio in sapien. Quisque malesuada, purus id pulvinar dictum, augue orci pellentesque mauris, quis dignissim purus turpis posuere neque. Nullam arcu augue, vehicula at posuere eu, scelerisque ac mauris. Morbi at mi non dolor mattis fringilla a ac metus. Integer vitae commodo sem. Phasellus at urna dapibus tortor mollis mollis. Sed vel felis tortor. Nunc accumsan leo eu lorem efficitur, mollis interdum sem auctor. Sed facilisis rhoncus ex.
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vulputate eros non nulla aliquet sollicitudin. Cras sit amet tempus odio. Ut malesuada molestie ante id dignissim. Morbi quis gravida risus. Proin finibus tellus eget nulla posuere efficitur. Nullam lectus dolor, pretium nec lectus eu, laoreet posuere tortor. Aliquam iaculis, est non sodales sollicitudin, leo dolor egestas lorem, eget luctus eros odio in sapien. Quisque malesuada, purus id pulvinar dictum, augue orci pellentesque mauris, quis dignissim purus turpis posuere neque. Nullam arcu augue, vehicula at posuere eu, scelerisque ac mauris. Morbi at mi non dolor mattis fringilla a ac metus. Integer vitae commodo sem. Phasellus at urna dapibus tortor mollis mollis. Sed vel felis tortor. Nunc accumsan leo eu lorem efficitur, mollis interdum sem auctor. Sed facilisis rhoncus ex.


                </section>
            </div>
            <div className="Note-overview-fixed-button" onClick={editNote}>
                <FaPencilAlt className="pencil-icon" size={30} title="Edit Note" ></FaPencilAlt>
            </div>
        </section>
    )
}

export default NoteOverview;