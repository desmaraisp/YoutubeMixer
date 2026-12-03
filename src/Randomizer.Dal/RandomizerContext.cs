using Microsoft.AspNetCore.DataProtection.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.ValueGeneration;

namespace Randomizer.Dal;

public class RandomizerContext(DbContextOptions<RandomizerContext> options) : DbContext(options), IDataProtectionKeyContext
{
	public DbSet<DataProtectionKey> DataProtectionKeys { get; set; }
	public DbSet<Player> Players { get; set; } = null!;
	public DbSet<Playlist> Playlists { get; set; } = null!;
	public DbSet<PlaylistSet> PlaylistSets { get; set; } = null!;
	public DbSet<PlaylistSetPlaylistMapping> PlaylistSetPlaylistMappings { get; set; } = null!;
	public DbSet<PlaylistTrack> PlaylistTracks { get; set; } = null!;
	protected override void OnModelCreating(ModelBuilder modelBuilder)
	{
		modelBuilder.Entity<Player>(c =>
		{
			c.Property(x => x.PlayerId).HasValueGenerator<SequentialGuidValueGenerator>();
			c.HasIndex(x => x.PlayerId).IsClustered(true);

			c.HasOne(x => x.PlaylistSet)
				.WithOne(x => x.Player)
				.HasForeignKey<Player>(x => x.PlaylistSetId)
				.IsRequired();
		});

		modelBuilder.Entity<Playlist>(c =>
		{
			c.Property(x => x.PlaylistId).HasValueGenerator<SequentialGuidValueGenerator>();
			c.HasIndex(x => x.PlaylistId).IsClustered(true);

			c.Property(x => x.PlaylistType).HasConversion<string>().HasMaxLength(50);

			c.Property(x => x.PlaylistName).HasMaxLength(255);
			c.Property(x => x.RemotePlaylistId).HasMaxLength(100);

			c.Property(x => x.UserId).HasMaxLength(100);
			c.HasIndex(x => x.UserId);

		});

		modelBuilder.Entity<PlaylistTrack>(c =>
		{
			c.Property(x => x.PlaylistTrackId).HasValueGenerator<SequentialGuidValueGenerator>();
			c.HasIndex(x => x.PlaylistTrackId).IsClustered(true);

			c.Property(x => x.TrackName).HasMaxLength(255);
			c.Property(x => x.RemoteTrackId).HasMaxLength(100);

			c.HasOne(x => x.Playlist)
				.WithMany(x => x.PlaylistTracks)
				.HasForeignKey(x => x.PlaylistId)
				.IsRequired();
		});

		modelBuilder.Entity<PlaylistSetPlaylistMapping>(c =>
		{
			c.Property(x => x.PlaylistSetPlaylistMappingId).HasValueGenerator<SequentialGuidValueGenerator>();
			c.HasIndex(x => x.PlaylistSetPlaylistMappingId).IsClustered(true);

			c.HasOne(x => x.Playlist)
				.WithMany(x => x.PlaylistSetPlaylistMappings)
				.HasForeignKey(x => x.PlaylistId)
				.IsRequired();

			c.HasOne(x => x.PlaylistSet)
				.WithMany(x => x.PlaylistSetPlaylistMappings)
				.HasForeignKey(x => x.PlaylistSetId)
				.IsRequired();
		});

		modelBuilder.Entity<PlaylistSet>(c =>
		{
			c.Property(x => x.PlaylistSetId).HasValueGenerator<SequentialGuidValueGenerator>();
			c.HasIndex(x => x.PlaylistSetId).IsClustered(true);

			c.Property(x => x.UserId).HasMaxLength(100);
			c.Property(x => x.PlaylistSetName).HasMaxLength(255);

			c.HasIndex(x => x.UserId);
		});
	}
}