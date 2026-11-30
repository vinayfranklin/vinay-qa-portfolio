using NUnit.Framework;
using OpenQA.Selenium;
using OpenQA.Selenium.Chrome;

namespace PortfolioDemo;
[TestFixture]
public class LoginTests {
    private IWebDriver? driver;
    [SetUp]
    public void SetUp() {
        var options = new ChromeOptions();
        options.AddArguments("--headless=new", "--no-sandbox", "--disable-dev-shm-usage");
        driver = new ChromeDriver(options);
        driver.Navigate().GoToUrl("http://127.0.0.1:4173");
    }
    [Test]
    public void ValidLoginShowsWelcomeMessage() {
        driver!.FindElement(By.Id("email")).SendKeys("qa@example.com");
        driver.FindElement(By.Id("password")).SendKeys("Password123!");
        driver.FindElement(By.Id("login")).Click();
        Assert.That(driver.FindElement(By.Id("message")).Text, Is.EqualTo("Welcome, QA user"));
    }
    [TearDown]
    public void TearDown() { driver?.Quit(); driver?.Dispose(); }
}
