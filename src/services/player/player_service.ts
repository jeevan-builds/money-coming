import axios from "axios";
import { FinalUserData, RawUserData } from "../../interface/server";

export const getUserDataFromSource = async (
    token: string,
    game_id: string
): Promise< FinalUserData | false | undefined> => {
    try {
        const response = await axios.get(
            `${process.env.service_base_url}/service/user/detail`, {
                headers: {
                    token
                }
            }
        );

        const userData: RawUserData | undefined = response?.data?.user;

        if (!userData) return;

        const { operatorId, user_id } = userData;
        const id = `${operatorId}:${user_id}`;
        const image = getImageValue(id);

        const finalData: FinalUserData = {
            ...userData,
            id, 
            game_id,
            token,
            image
        };

        return finalData;

    } catch (error) {
        console.error('Error fetching User data', error);
        return false;
    }
};

function getImageValue (id: string): number {
    let sum = 0;

    for (const char of id) {
        sum += char.charCodeAt(0);
    }
    return (sum % 7) + 1;
}