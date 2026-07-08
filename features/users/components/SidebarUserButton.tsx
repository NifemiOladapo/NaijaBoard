import { auth } from "@clerk/nextjs/server"
import SidebarUserButtonClient from "./_SidebarUserButtonClient"

const SidebarUserButton = async () => {
    const { userId } = await auth()
    return (
        <SidebarUserButtonClient user={{email:"nidethedev@gmail.com", name : "Nifemi Oladapo", imageUrl : ""}}/>
    )
}

export default SidebarUserButton