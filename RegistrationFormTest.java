import org.openqa.selenium.*;
import org.openqa.selenium.chrome.ChromeDriver;
import java.time.Duration;
import java.io.File;
import org.apache.commons.io.FileUtils;

public class RegistrationFormTest {

    public static void main(String[] args) throws Exception {

        WebDriver driver = new ChromeDriver();
        driver.manage().timeouts().implicitlyWait(Duration.ofSeconds(10));
        driver.manage().window().maximize();

        driver.get("http://127.0.0.1:5500/index.html");
        System.out.println("URL: " + driver.getCurrentUrl());
        System.out.println("Title: " + driver.getTitle());

=        driver.findElement(By.id("firstName")).sendKeys("Nithin");
        driver.findElement(By.id("email")).sendKeys("test@gmail.com");
        driver.findElement(By.id("phone")).sendKeys("9876543210");
        driver.findElement(By.id("password")).sendKeys("Test@123");
        driver.findElement(By.id("confirmPassword")).sendKeys("Test@123");
        driver.findElement(By.id("genderMale")).click();
        driver.findElement(By.id("terms")).click();

        driver.findElement(By.id("submitBtn")).click();
        Thread.sleep(2000);

        TakesScreenshot ts = (TakesScreenshot) driver;
        File src = ts.getScreenshotAs(OutputType.FILE);
        FileUtils.copyFile(src, new File("error-state.png"));

        driver.navigate().refresh();

        driver.findElement(By.id("firstName")).sendKeys("Nithin");
        driver.findElement(By.id("lastName")).sendKeys("Yalakala");
        driver.findElement(By.id("email")).sendKeys("valid@gmail.com");
        driver.findElement(By.id("phone")).sendKeys("9876543210");
        driver.findElement(By.id("password")).sendKeys("Strong@123");
        driver.findElement(By.id("confirmPassword")).sendKeys("Strong@123");
        driver.findElement(By.id("genderMale")).click();
        driver.findElement(By.id("terms")).click();

        driver.findElement(By.id("submitBtn")).click();
        Thread.sleep(2000);

        src = ts.getScreenshotAs(OutputType.FILE);
        FileUtils.copyFile(src, new File("success-state.png"));

        driver.quit();
    }
}
