import React, { useEffect, useState, useContext } from 'react'
import RecentCard from '../components/RecentCard';
import { plantService } from '../service/api';
import { AuthContext } from '../context/AuthContext';


// Service imports
import { userService } from '../service/api';
import { NavLink, useNavigate } from 'react-router-dom';

// icons
import { IoMailOpenOutline } from "react-icons/io5";
import { IoCalendarClearOutline } from "react-icons/io5";
import { MdEdit } from "react-icons/md";
import { CiLogout } from "react-icons/ci";

// images
import camera from '../assets/Desktop_image/camera.png';
import profile from '../assets/Desktop_image/profile_image.jpg';
import profile_bg from '../assets/Desktop_image/nagu.jpg';

const Profile = () => {

  const [userData, setUserData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [scanHistory, setScanHistory] = useState(null);
  const [tags, setTags] = useState(null);
  const [recentScans, setRecentScans] = useState(null);
  const user_exist =localStorage.getItem('user');

  const navigate = useNavigate();

  const handleUser = () =>{
    localStorage.removeItem('token');
    navigate('/login');
  }

  useEffect(() => {
    
    let isMounted = true;

    const handleProfile = async() =>{
      try {
        setIsLoading(true);
        const user = await userService.getUserData();
        console.log("New user data: ", user.data.data);
        
        if(!user || !user.data){
          console.log("User not found");
          return;
        }

        const Profile = user.data.data ?? user.data;
        console.log("Profile: ", Profile);
        
          const formattedCreatedAt = Profile?.created_at
            ? new Date(Profile.created_at).toLocaleDateString("en-GB", {
                day: "numeric",
                month: "long",
                year: "numeric",
              })
            : "N/A";
            
          const result = {
            "name": Profile.name,
            "email": Profile.email,
            "created_at": formattedCreatedAt
          };
          
          setUserData(result)
          

        const bodyData = user.data.data;
        console.log("Fetch data: ", bodyData);
        setScanHistory(bodyData.scan_history);
        setTags(bodyData);          
          
          //  Profile body data
          // console.log("Profile Body: ",bodyData);
          // console.log("Favorites Body: ",bodyData.favorites);
          // setRecentScans(bodyData.scans);
          // console.log("Scan history: ", bodyData.scans);
          
          
      } catch (error) {
        console.log(error.message);
      }finally{
        if(isMounted) setIsLoading(false);
      }
      
    }

    handleProfile();
    return () =>{
      isMounted = false;
    };
  }, [])

  const formatDate = (dateString) => {
    if (!dateString) return "";
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  if (isLoading) {
    return (
      <div className="w-full min-h-screen flex items-center justify-center bg-[#E8F5E9]">
        <p className="text-xl font-semibold">Loading profile...</p>
      </div>
    );
  }

  return (
    <section className='w-full min-w-0 h-screen bg-[#E8F5E9] flex items-center p-5'>

      <div className='border-white/40 shadow-[6px_8px_20px_rgba(0,0,0,0.22),-8px_-8px_20px_rgba(255,255,255,0.12)] overflow-hidden w-full h-full border-2 rounded-3xl flex items-center'>

      {/*  left section  */}
        <div className='h-full w-[35%] relative bg-center bg-cover pt-15 shrink-0 flex flex-col items-center ' style={{backgroundImage:`url(${profile_bg})`}}>
          
          <div className='w-full h-fit flex flex-col gap-10 items-center px-5'>

            {/*  Profile image */}
            <div className='w-60 h-60 shrink-0 rounded-4xl relative border-2 border-[#2b532a] bg-center bg-cover' style={{backgroundImage: `url(${profile})`}}>
              <button className='w-12 h-12 bg-[#2b532a] border-none rounded-[50%] absolute -bottom-3 -right-3 flex items-center justify-center transition-all duration-200 hover:bg-[#346e33] cursor-pointer '>
                <MdEdit className='text-3xl text-white' />
              </button>
            </div>

            <div className='w-full h-fit flex items-center flex-col'>

              <h1 className='relative w-fit border p-2 px-4 bg-[#E8F5E9] rounded-2xl h-fit flex flex-col justify-center text-3xl font-["nunito"] font-bold'>
               <p className='font-semibold'>Hello,</p>
                {userData.name ? userData.name : "new user"}
              </h1>

            </div>

          </div>

          <button
          onClick={handleUser}
            className='w-fit h-fit flex items-center justify-center gap-1 text-2xl font-bold font-["nunito"] border rounded-xl py-1 px-3 bg-red-400 text-gray-600 cursor-pointer absolute bottom-10'
          >
            <CiLogout  />
            Log Out
          </button>
        </div>

        <div className='w-full min-w-0 h-full bg-white p-5 flex flex-col items-center gap-15 pt-20'>
          {/*  ------- Tabs ------- */}
          <div className='w-full h-fit flex items-center justify-center gap-10'>

            <div className='w-60.5 h-27 border-2 rounded-2xl bg-[#E8F5E9] border-none flex justify-center flex-col '>
              <h1 className='w-full h-fit text-3xl font-bold font-["nunito"] pl-8'>
                Join Date:</h1>
              <p className='w-full h-fit text-2xl font-semibold font-["nunito"] pl-8'>
                { userData.created_at ? userData.created_at : 'randome date'}
              </p>
            </div>

            <div className='w-60.5 h-27 border-2 rounded-2xl bg-[#E8F5E9] border-none flex justify-center flex-col '>
              <h1 className='w-full h-fit text-3xl font-bold font-["nunito"] pl-8'>
                Total Scans:</h1>
              <p className='w-full h-fit text-2xl font-semibold font-["nunito"] flex items-center justify-center'>
                {tags.total_scans}
              </p>
            </div>

            <div className='w-60.5 h-27 border-2 rounded-2xl bg-[#E8F5E9] border-none flex justify-center flex-col '>
              <h1 className='w-full h-fit text-3xl font-bold font-["nunito"] pl-8'>
                Favorite's:</h1>
              <p className='w-full h-fit text-2xl font-semibold font-["nunito"] flex items-center justify-center'>
                {tags.favorites.length}
              </p>
            
            </div>

          </div>

          {/* ------- Scans ------- */}
          <div className='w-[87%] h-100 border-2 rounded-2xl bg-[#E8F5E9] 
          border-none p-5 flex items-center overflow-y-hidden overflow-x-auto gap-10 scrollbar-none'>

            {
              scanHistory.map((plant)=> (
                <div 
                  key={plant.id}
                  className='w-60 h-80 border-2 bg-white rounded-xl shrink-0 flex flex-col p-3 gap-5'>
              
                  <h1 className='w-full h-fit flex flex-col text-xl font-bold font-["nunito"] text-[#2b532a] shrink-0'>
                    Scan On:
                    <p className='text-gray-600 font-semibold w-full flex items-center justify-center pt-2'>
                      {plant.scanned_at ? formatDate(plant.scanned_at) : "not found" }
                    </p>
                  </h1>

                  {/* ------- Plant Image ------- */}
                  <div className='w-full flex-1 border bg-center bg-cover' style={{backgroundImage: `url(${plant.plant.image_url})`}}>

                  </div>

                </div>
              ))
            }

            

          </div>

        </div>
        <NavLink 
         to='/home'
        className='w-fit h-fit px-4 p-2 text-xl right-8 bottom-8 flex items-center justify-center absolute bg-[#2b532a] text-white font-bold font-["nunito"] rounded-xl cursor-pointer'>
          back
        </NavLink>
      </div>

    </section>
  )
}

export default Profile