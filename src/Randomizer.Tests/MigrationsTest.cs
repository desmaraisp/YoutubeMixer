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
			.UseNpgsql("connectionString", y =>
			{
				y.MigrationsAssembly("Randomizer.Dal.Migrations.Postgresql");
			})
			.Options;

		var context = new RandomizerContext(options);
		Assert.IsFalse(context.Database.HasPendingModelChanges(), "Database has pending migrations");
	}
}