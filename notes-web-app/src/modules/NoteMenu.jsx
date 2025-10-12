import '../styles/NoteMenu.css'
import {LuArrowDownUp} from "react-icons/lu";
import NoteSnapshot from './NoteSnapshot.jsx'

function NoteMenu({setRoute}) {
    return(
        <>
        <section className="Page-body-filters">
            <div className="Page-body-filter" tabIndex={0}>Name
                <LuArrowDownUp className="icon arrow-icon" size={17} />
            </div>
            <div className="Page-body-filter" tabIndex={0}>Date
                <LuArrowDownUp className="icon arrow-icon" size={17} />
            </div>
        </section>
    <section className="Page-body-content">
        <div className="Page-body-content-note-snapshots">
            <NoteSnapshot setRoute={setRoute}></NoteSnapshot>
            <NoteSnapshot></NoteSnapshot>
            <NoteSnapshot></NoteSnapshot>
            <NoteSnapshot></NoteSnapshot>
            <NoteSnapshot></NoteSnapshot>
            <NoteSnapshot></NoteSnapshot>
        </div>

                <span className="Page-body-content-text">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vulputate eros non nulla aliquet sollicitudin. Cras sit amet tempus odio. Ut malesuada molestie ante id dignissim. Morbi quis gravida risus. Proin finibus tellus eget nulla posuere efficitur. Nullam lectus dolor, pretium nec lectus eu, laoreet posuere tortor. Aliquam iaculis, est non sodales sollicitudin, leo dolor egestas lorem, eget luctus eros odio in sapien. Quisque malesuada, purus id pulvinar dictum, augue orci pellentesque mauris, quis dignissim purus turpis posuere neque. Nullam arcu augue, vehicula at posuere eu, scelerisque ac mauris. Morbi at mi non dolor mattis fringilla a ac metus. Integer vitae commodo sem. Phasellus at urna dapibus tortor mollis mollis. Sed vel felis tortor. Nunc accumsan leo eu lorem efficitur, mollis interdum sem auctor. Sed facilisis rhoncus ex.

                Proin eu arcu sit amet magna sodales lobortis quis ac metus. Mauris finibus dignissim quam ac tristique. Morbi eget maximus massa, at gravida lorem. Maecenas aliquam dolor ligula, vel consequat velit aliquam ac. Aliquam gravida odio ac diam aliquam pellentesque. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Mauris ac pellentesque tellus.

                Morbi mattis condimentum feugiat. Maecenas et lobortis nulla. Cras ultrices convallis lacus, congue fringilla lorem varius eu. Suspendisse potenti. Donec est metus, eleifend eget ullamcorper non, vestibulum at neque. Mauris mollis posuere dolor quis sollicitudin. Praesent tempor tincidunt scelerisque. Nam dapibus magna eu mattis sollicitudin. Ut justo lectus, efficitur in ex vitae, consequat aliquet lectus. Proin lobortis vel lacus at consequat.

                Nunc nec scelerisque libero. Quisque vel sodales mauris. Mauris vehicula interdum massa in maximus. Vestibulum varius ullamcorper tortor et pulvinar. Vestibulum egestas dui ligula, vitae sollicitudin turpis tincidunt nec. Cras vulputate arcu eget metus porta, eget fringilla ligula interdum. Mauris id erat purus. Nulla vel sagittis mauris. Aliquam aliquam, justo at malesuada feugiat, leo quam placerat dui, ut posuere arcu eros a nisi. Sed venenatis hendrerit diam, ut sagittis odio dignissim in.

                Maecenas finibus mauris id augue molestie aliquet. Phasellus tempor neque purus, ut molestie nulla pretium vel. Vestibulum non orci et nunc vehicula euismod id et lorem. Vivamus eleifend sem dui, vel scelerisque sapien rhoncus quis. Pellentesque rhoncus vitae tortor vel rutrum. Proin iaculis quam a metus gravida ornare. Donec commodo blandit ipsum. Aliquam cursus orci a urna egestas, in mattis turpis aliquet. Etiam tincidunt ac elit sed luctus. Pellentesque tincidunt lectus eget mollis tincidunt. Sed pulvinar sit amet ex ac ornare. Quisque mi mi, lobortis et venenatis sed, ultrices vel metus.
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vulputate eros non nulla aliquet sollicitudin. Cras sit amet tempus odio. Ut malesuada molestie ante id dignissim. Morbi quis gravida risus. Proin finibus tellus eget nulla posuere efficitur. Nullam lectus dolor, pretium nec lectus eu, laoreet posuere tortor. Aliquam iaculis, est non sodales sollicitudin, leo dolor egestas lorem, eget luctus eros odio in sapien. Quisque malesuada, purus id pulvinar dictum, augue orci pellentesque mauris, quis dignissim purus turpis posuere neque. Nullam arcu augue, vehicula at posuere eu, scelerisque ac mauris. Morbi at mi non dolor mattis fringilla a ac metus. Integer vitae commodo sem. Phasellus at urna dapibus tortor mollis mollis. Sed vel felis tortor. Nunc accumsan leo eu lorem efficitur, mollis interdum sem auctor. Sed facilisis rhoncus ex.

                Proin eu arcu sit amet magna sodales lobortis quis ac metus. Mauris finibus dignissim quam ac tristique. Morbi eget maximus massa, at gravida lorem. Maecenas aliquam dolor ligula, vel consequat velit aliquam ac. Aliquam gravida odio ac diam aliquam pellentesque. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Mauris ac pellentesque tellus.

                Morbi mattis condimentum feugiat. Maecenas et lobortis nulla. Cras ultrices convallis lacus, congue fringilla lorem varius eu. Suspendisse potenti. Donec est metus, eleifend eget ullamcorper non, vestibulum at neque. Mauris mollis posuere dolor quis sollicitudin. Praesent tempor tincidunt scelerisque. Nam dapibus magna eu mattis sollicitudin. Ut justo lectus, efficitur in ex vitae, consequat aliquet lectus. Proin lobortis vel lacus at consequat.

                Nunc nec scelerisque libero. Quisque vel sodales mauris. Mauris vehicula interdum massa in maximus. Vestibulum varius ullamcorper tortor et pulvinar. Vestibulum egestas dui ligula, vitae sollicitudin turpis tincidunt nec. Cras vulputate arcu eget metus porta, eget fringilla ligula interdum. Mauris id erat purus. Nulla vel sagittis mauris. Aliquam aliquam, justo at malesuada feugiat, leo quam placerat dui, ut posuere arcu eros a nisi. Sed venenatis hendrerit diam, ut sagittis odio dignissim in.

                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vulputate eros non nulla aliquet sollicitudin. Cras sit amet tempus odio. Ut malesuada molestie ante id dignissim. Morbi quis gravida risus. Proin finibus tellus eget nulla posuere efficitur. Nullam lectus dolor, pretium nec lectus eu, laoreet posuere tortor. Aliquam iaculis, est non sodales sollicitudin, leo dolor egestas lorem, eget luctus eros odio in sapien. Quisque malesuada, purus id pulvinar dictum, augue orci pellentesque mauris, quis dignissim purus turpis posuere neque. Nullam arcu augue, vehicula at posuere eu, scelerisque ac mauris. Morbi at mi non dolor mattis fringilla a ac metus. Integer vitae commodo sem. Phasellus at urna dapibus tortor mollis mollis. Sed vel felis tortor. Nunc accumsan leo eu lorem efficitur, mollis interdum sem auctor. Sed facilisis rhoncus ex.

                Proin eu arcu sit amet magna sodales lobortis quis ac metus. Mauris finibus dignissim quam ac tristique. Morbi eget maximus massa, at gravida lorem. Maecenas aliquam dolor ligula, vel consequat velit aliquam ac. Aliquam gravida odio ac diam aliquam pellentesque. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Mauris ac pellentesque tellus.

                Morbi mattis condimentum feugiat. Maecenas et lobortis nulla. Cras ultrices convallis lacus, congue fringilla lorem varius eu. Suspendisse potenti. Donec est metus, eleifend eget ullamcorper non, vestibulum at neque. Mauris mollis posuere dolor quis sollicitudin. Praesent tempor tincidunt scelerisque. Nam dapibus magna eu mattis sollicitudin. Ut justo lectus, efficitur in ex vitae, consequat aliquet lectus. Proin lobortis vel lacus at consequat.

                Nunc nec scelerisque libero. Quisque vel sodales mauris. Mauris vehicula interdum massa in maximus. Vestibulum varius ullamcorper tortor et pulvinar. Vestibulum egestas dui ligula, vitae sollicitudin turpis tincidunt nec. Cras vulputate arcu eget metus porta, eget fringilla ligula interdum. Mauris id erat purus. Nulla vel sagittis mauris. Aliquam aliquam, justo at malesuada feugiat, leo quam placerat dui, ut posuere arcu eros a nisi. Sed venenatis hendrerit diam, ut sagittis odio dignissim in.

                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vulputate eros non nulla aliquet sollicitudin. Cras sit amet tempus odio. Ut malesuada molestie ante id dignissim. Morbi quis gravida risus. Proin finibus tellus eget nulla posuere efficitur. Nullam lectus dolor, pretium nec lectus eu, laoreet posuere tortor. Aliquam iaculis, est non sodales sollicitudin, leo dolor egestas lorem, eget luctus eros odio in sapien. Quisque malesuada, purus id pulvinar dictum, augue orci pellentesque mauris, quis dignissim purus turpis posuere neque. Nullam arcu augue, vehicula at posuere eu, scelerisque ac mauris. Morbi at mi non dolor mattis fringilla a ac metus. Integer vitae commodo sem. Phasellus at urna dapibus tortor mollis mollis. Sed vel felis tortor. Nunc accumsan leo eu lorem efficitur, mollis interdum sem auctor. Sed facilisis rhoncus ex.

                Proin eu arcu sit amet magna sodales lobortis quis ac metus. Mauris finibus dignissim quam ac tristique. Morbi eget maximus massa, at gravida lorem. Maecenas aliquam dolor ligula, vel consequat velit aliquam ac. Aliquam gravida odio ac diam aliquam pellentesque. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Mauris ac pellentesque tellus.

                Morbi mattis condimentum feugiat. Maecenas et lobortis nulla. Cras ultrices convallis lacus, congue fringilla lorem varius eu. Suspendisse potenti. Donec est metus, eleifend eget ullamcorper non, vestibulum at neque. Mauris mollis posuere dolor quis sollicitudin. Praesent tempor tincidunt scelerisque. Nam dapibus magna eu mattis sollicitudin. Ut justo lectus, efficitur in ex vitae, consequat aliquet lectus. Proin lobortis vel lacus at consequat.

                Nunc nec scelerisque libero. Quisque vel sodales mauris. Mauris vehicula interdum massa in maximus. Vestibulum varius ullamcorper tortor et pulvinar. Vestibulum egestas dui ligula, vitae sollicitudin turpis tincidunt nec. Cras vulputate arcu eget metus porta, eget fringilla ligula interdum. Mauris id erat purus. Nulla vel sagittis mauris. Aliquam aliquam, justo at malesuada feugiat, leo quam placerat dui, ut posuere arcu eros a nisi. Sed venenatis hendrerit diam, ut sagittis odio dignissim in.
                </span>


    </section>
        </>
    )

}

export default NoteMenu;