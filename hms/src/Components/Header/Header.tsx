import { ActionIcon, Button } from '@mantine/core';
import { IconBellRinging, IconLayoutSidebarLeftCollapseFilled } from '@tabler/icons-react';
import ProfileMenu from './ProfileMenu';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { removeJwt } from '../../Slices/JwtSlices';
import { removeUser } from '../../Slices/UserSlices';

const Header = () => {
  const dispatch=useDispatch();
  const jwt=useSelector((state:any)=>state.jwt);
  
  const handleLogout=()=>{
    console.log("Logout")
    dispatch(removeJwt());
    dispatch(removeUser())
  }
  return (
    <div className="w-full h-16 flex justify-between px-5 items-center bg-light shadow-lg">
      <ActionIcon variant="transparent" size="lg" radius="sm" aria-label="Settings">
        <IconLayoutSidebarLeftCollapseFilled style={{ width: "70%", height: "70%" }} />
      </ActionIcon>

      <div className="flex gap-3 justify-between items-center">
        {
          jwt?<Button color='red' onClick={handleLogout}>Logout</Button>:
          <Link to="login"><Button>Login</Button></Link>
        }
       <ActionIcon variant="transparent" size="xl" radius="sm" aria-label="Settings">
        <IconBellRinging style={{ width: "60%", height: "60%" }} />
      </ActionIcon>
      {jwt&&<ProfileMenu/>}
      </div>

    </div>
  );
};

export default Header;
