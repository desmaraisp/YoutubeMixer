[CmdletBinding()]
param (
	[Parameter(Mandatory)]
	[string]
	$Version
)


dotnet ef migrations bundle --project ./src/Randomizer.Api/Randomizer.Api.csproj --output "artifacts/randomizer.$Version.efbundle" --force 
dotnet ef migrations script --project ./src/Randomizer.Api/Randomizer.Api.csproj --output "artifacts/randomizer.migrations.$Version.sql" --idempotent 