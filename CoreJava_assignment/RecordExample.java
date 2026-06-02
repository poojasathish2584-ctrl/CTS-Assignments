import java.util.List;

record Person(String name, int age) {}

public class RecordExample {

    public static void main(String[] args) {

        List<Person> persons = List.of(
                new Person("John", 25),
                new Person("Alice", 18),
                new Person("David", 35)
        );

        System.out.println("All Persons:");
        persons.forEach(System.out::println);

        System.out.println("\nAge > 20:");

        persons.stream()
               .filter(p -> p.age() > 20)
               .forEach(System.out::println);
    }
}