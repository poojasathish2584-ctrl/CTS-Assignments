import java.lang.reflect.Method;

class Test {

    public void display() {
        System.out.println("Hello Reflection");
    }
}

public class ReflectionDemo {

    public static void main(String[] args)
            throws Exception {

        Class<?> cls =
                Class.forName("Test");

        Method[] methods =
                cls.getDeclaredMethods();

        for(Method m : methods) {
            System.out.println(
                    "Method: "
                            + m.getName());
        }

        Object obj =
                cls.getDeclaredConstructor()
                        .newInstance();

        Method method =
                cls.getMethod("display");

        method.invoke(obj);
    }
}
