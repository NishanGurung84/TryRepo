import javax.servlet.ServletException;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.io.IOException;

@WebServlet("/user")
public class UserServlet extends HttpServlet {

    protected void doPost(HttpServletRequest request, HttpServletResponse response)
            throws ServletException, IOException {

        String name = request.getParameter("name");
        String address = request.getParameter("address");
        String email = request.getParameter("email");
        String gender = request.getParameter("gender");

        request.setAttribute("name", name);
        request.setAttribute("address", address);
        request.setAttribute("email", email);
        request.setAttribute("gender", gender);

        request.getRequestDispatcher("/Practise/showStudent.jsp")
                .forward(request, response);
    }
}
