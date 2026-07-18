import { JsonReader } from '../../utils/JsonReader';
import { Account } from '../../models/Account';
import { FilePaths } from '../../constants/FilePaths';

export class AccountsData {

    public static getAllAccounts(): Account[] {

        return JsonReader.readJson<Account[]>(
            FilePaths.ACCOUNTS
        );

    }

}