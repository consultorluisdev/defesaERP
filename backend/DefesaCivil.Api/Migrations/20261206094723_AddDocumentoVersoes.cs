using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace DefesaCivil.Api.Migrations
{
    /// <inheritdoc />
    public partial class AddDocumentoVersoes : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<string>(
                name: "grupo_id",
                table: "documentos",
                type: "character varying(32)",
                maxLength: 32,
                nullable: true);

            migrationBuilder.AddColumn<int>(
                name: "versao",
                table: "documentos",
                type: "integer",
                nullable: false,
                defaultValue: 1);

            migrationBuilder.CreateIndex(
                name: "IX_documentos_grupo_id_versao",
                table: "documentos",
                columns: new[] { "grupo_id", "versao" },
                unique: true);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropIndex(
                name: "IX_documentos_grupo_id_versao",
                table: "documentos");

            migrationBuilder.DropColumn(
                name: "grupo_id",
                table: "documentos");

            migrationBuilder.DropColumn(
                name: "versao",
                table: "documentos");
        }
    }
}
