package demo;
import io.cucumber.java.After;
import io.cucumber.java.en.*;
import org.openqa.selenium.*;
import org.openqa.selenium.chrome.ChromeOptions;
import org.openqa.selenium.chrome.ChromeDriver;
import static org.junit.jupiter.api.Assertions.assertEquals;

public class LoginSteps {
  private WebDriver driver;
  @Given("the demo login page is open")
  public void openPage() {
    ChromeOptions options = new ChromeOptions();
    options.addArguments("--headless=new", "--no-sandbox", "--disable-dev-shm-usage");
    driver = new ChromeDriver(options);
    driver.get("http://127.0.0.1:4173");
  }
  @When("the user enters valid credentials")
  public void enterCredentials() {
    driver.findElement(By.id("email")).sendKeys("qa@example.com");
    driver.findElement(By.id("password")).sendKeys("Password123!");
    driver.findElement(By.id("login")).click();
  }
  @Then("the welcome message is shown")
  public void verifyWelcome() {
    assertEquals("Welcome, QA user", driver.findElement(By.id("message")).getText());
  }
  @After
  public void closeBrowser() { if (driver != null) driver.quit(); }
}
