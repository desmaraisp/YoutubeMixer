using Microsoft.EntityFrameworkCore;
using Microsoft.VisualStudio.TestTools.UnitTesting;
using Randomizer.Dal;

namespace Randomizer.Tests;

[TestClass]
public class MigrationsTest
{
	[TestMethod]
	public void HasPendingMigrations()
	{
		var options = new DbContextOptionsBuilder<RandomizerContext>()
			.UseNpgsql("Host=localhost;Port=5432;Database=default_database;Username=username;Password=password")
			.Options;

		var context = new RandomizerContext(options);
		Assert.IsFalse(context.Database.HasPendingModelChanges(), "Database has pending migrations");
	}
}