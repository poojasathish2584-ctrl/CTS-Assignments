import java.sql.*;

public class TransactionDemo {

    public static void main(String[] args) {

        String url =
                "jdbc:mysql://localhost:3306/college";

        String user="root";
        String password="root";

        try {

            Connection con =
                    DriverManager.getConnection(
                            url,user,password);

            con.setAutoCommit(false);

            Statement st = con.createStatement();

            st.executeUpdate(
                    "UPDATE accounts SET balance=balance-200 WHERE id=1");

            st.executeUpdate(
                    "UPDATE accounts SET balance=balance+200 WHERE id=2");

            con.commit();

            System.out.println("Transfer Successful");

        } catch(Exception e) {

            System.out.println("Transaction Failed");
        }
    }
}