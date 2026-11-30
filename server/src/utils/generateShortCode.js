import {nanoid} from 'nanoid';
//nanoid accepts a length of argument

const generateShortCode=()=>
{
    const shortCode=nanoid(6);
    return shortCode;
}
export default generateShortCode;