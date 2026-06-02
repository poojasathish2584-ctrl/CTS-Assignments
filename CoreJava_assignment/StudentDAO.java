import java.sql.*;

public class StudentDAO {

    static String url =
            "jdbc:mysql://localhost:3306/college";
    static String user = "root";
    static String password = "root";

    public static void insertStudent(int id, String name)
            throws Exception {

        Connection con =
                DriverManager.getConnection(url,user,password);

        String sql =
                "INSERT INTO students(id,name) VALUES(?,?)";

        PreparedStatement ps =
                con.prepareStatement(sql);

        ps.setInt(1,id);
        ps.setString(2,name);

        ps.executeUpdate();

        con.close();
    }

    public static void updateStudent(int id,String name)
            throws Exception {

        Connection con =
                DriverManager.getConnection(url,user,password);

        String sql =
                "UPDATE students SET name=? WHERE id=?";

        PreparedStatement ps =
                con.prepareStatement(sql);

        ps.setString(1,name);
        ps.setInt(2,id);

        ps.executeUpdate();

        con.close();
    }

    public static void main(String[] args)
            throws Exception {

        insertStudent(3,"David");

        updateStudent(3,"Michael");

        System.out.println("Insert & Update Successful");
    }
}