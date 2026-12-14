import { Outlet } from "react-router-dom";
import AccountSettingSider from "./sider/AccountSettingSider";
import Card from "../shared/components/cards/Card";
import { Suspense } from "react";
import ContainerTitle from "../shared/components/ContainerTitle";
import GlobalLoading from "../shared/components/loading/GlobalLoading";

export default function AccountLayout() {

    return (
        <ContainerTitle title="Cài đặt tài khoản">
            <Card className="relative flex min-h-96 p-0 m-4 sm:m-6 overflow-hidden">
                <AccountSettingSider/>
                <div className="pl-12 lg:pl-72 w-full">
                    <Suspense fallback={<GlobalLoading fullScreen={false}/>}>
                        <Outlet/>
                    </Suspense>
                </div>
            </Card>
        </ContainerTitle>
    )
}
