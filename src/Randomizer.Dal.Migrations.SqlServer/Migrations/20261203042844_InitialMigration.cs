using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Randomizer.Dal.Migrations.SqlServer.Migrations
{
    /// <inheritdoc />
    public partial class InitialMigration : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.CreateTable(
                name: "DataProtectionKeys",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    FriendlyName = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    Xml = table.Column<string>(type: "nvarchar(max)", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_DataProtectionKeys", x => x.Id);
                });

            migrationBuilder.CreateTable(
                name: "Playlists",
                columns: table => new
                {
                    PlaylistId = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    PlaylistName = table.Column<string>(type: "nvarchar(255)", maxLength: 255, nullable: false),
                    RemotePlaylistId = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: false),
                    PlaylistType = table.Column<string>(type: "nvarchar(50)", maxLength: 50, nullable: false),
                    TrackCount = table.Column<int>(type: "int", nullable: false),
                    UserId = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Playlists", x => x.PlaylistId);
                });

            migrationBuilder.CreateTable(
                name: "PlaylistSets",
                columns: table => new
                {
                    PlaylistSetId = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    PlaylistSetName = table.Column<string>(type: "nvarchar(255)", maxLength: 255, nullable: false),
                    UserId = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_PlaylistSets", x => x.PlaylistSetId);
                });

            migrationBuilder.CreateTable(
                name: "PlaylistTracks",
                columns: table => new
                {
                    PlaylistTrackId = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    TrackName = table.Column<string>(type: "nvarchar(255)", maxLength: 255, nullable: false),
                    RemoteTrackId = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: false),
                    PlaylistId = table.Column<Guid>(type: "uniqueidentifier", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_PlaylistTracks", x => x.PlaylistTrackId);
                    table.ForeignKey(
                        name: "FK_PlaylistTracks_Playlists_PlaylistId",
                        column: x => x.PlaylistId,
                        principalTable: "Playlists",
                        principalColumn: "PlaylistId",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateTable(
                name: "Players",
                columns: table => new
                {
                    PlayerId = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    CurrentTrackIndex = table.Column<int>(type: "int", nullable: false),
                    OrderingSeed = table.Column<int>(type: "int", nullable: false),
                    PlaylistSetId = table.Column<Guid>(type: "uniqueidentifier", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Players", x => x.PlayerId);
                    table.ForeignKey(
                        name: "FK_Players_PlaylistSets_PlaylistSetId",
                        column: x => x.PlaylistSetId,
                        principalTable: "PlaylistSets",
                        principalColumn: "PlaylistSetId",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateTable(
                name: "PlaylistSetPlaylistMappings",
                columns: table => new
                {
                    PlaylistSetPlaylistMappingId = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    PlaylistSetId = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    PlaylistId = table.Column<Guid>(type: "uniqueidentifier", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_PlaylistSetPlaylistMappings", x => x.PlaylistSetPlaylistMappingId);
                    table.ForeignKey(
                        name: "FK_PlaylistSetPlaylistMappings_PlaylistSets_PlaylistSetId",
                        column: x => x.PlaylistSetId,
                        principalTable: "PlaylistSets",
                        principalColumn: "PlaylistSetId",
                        onDelete: ReferentialAction.Cascade);
                    table.ForeignKey(
                        name: "FK_PlaylistSetPlaylistMappings_Playlists_PlaylistId",
                        column: x => x.PlaylistId,
                        principalTable: "Playlists",
                        principalColumn: "PlaylistId",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateIndex(
                name: "IX_Players_PlayerId",
                table: "Players",
                column: "PlayerId")
                .Annotation("SqlServer:Clustered", true);

            migrationBuilder.CreateIndex(
                name: "IX_Players_PlaylistSetId",
                table: "Players",
                column: "PlaylistSetId",
                unique: true);

            migrationBuilder.CreateIndex(
                name: "IX_Playlists_PlaylistId",
                table: "Playlists",
                column: "PlaylistId")
                .Annotation("SqlServer:Clustered", true);

            migrationBuilder.CreateIndex(
                name: "IX_Playlists_UserId",
                table: "Playlists",
                column: "UserId");

            migrationBuilder.CreateIndex(
                name: "IX_PlaylistSetPlaylistMappings_PlaylistId",
                table: "PlaylistSetPlaylistMappings",
                column: "PlaylistId");

            migrationBuilder.CreateIndex(
                name: "IX_PlaylistSetPlaylistMappings_PlaylistSetId",
                table: "PlaylistSetPlaylistMappings",
                column: "PlaylistSetId");

            migrationBuilder.CreateIndex(
                name: "IX_PlaylistSetPlaylistMappings_PlaylistSetPlaylistMappingId",
                table: "PlaylistSetPlaylistMappings",
                column: "PlaylistSetPlaylistMappingId")
                .Annotation("SqlServer:Clustered", true);

            migrationBuilder.CreateIndex(
                name: "IX_PlaylistSets_PlaylistSetId",
                table: "PlaylistSets",
                column: "PlaylistSetId")
                .Annotation("SqlServer:Clustered", true);

            migrationBuilder.CreateIndex(
                name: "IX_PlaylistSets_UserId",
                table: "PlaylistSets",
                column: "UserId");

            migrationBuilder.CreateIndex(
                name: "IX_PlaylistTracks_PlaylistId",
                table: "PlaylistTracks",
                column: "PlaylistId");

            migrationBuilder.CreateIndex(
                name: "IX_PlaylistTracks_PlaylistTrackId",
                table: "PlaylistTracks",
                column: "PlaylistTrackId")
                .Annotation("SqlServer:Clustered", true);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "DataProtectionKeys");

            migrationBuilder.DropTable(
                name: "Players");

            migrationBuilder.DropTable(
                name: "PlaylistSetPlaylistMappings");

            migrationBuilder.DropTable(
                name: "PlaylistTracks");

            migrationBuilder.DropTable(
                name: "PlaylistSets");

            migrationBuilder.DropTable(
                name: "Playlists");
        }
    }
}
