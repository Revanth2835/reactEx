import './index.css'
const UserProfile = (props) => { 
    const {userDetails} = props; 
    const {imageUrl,name, role} = userDetails;
    return (
        <li className="list">
            <img src={imageUrl} className='image' alt="user"/>
            <div>
                <p> {name} </p>
                <p> {role} </p>
            </div>
        </li>
    )
}
export default UserProfile;